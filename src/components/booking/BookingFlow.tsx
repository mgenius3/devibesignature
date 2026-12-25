"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { BookingResult } from "@/app/booking/actions";
import {
  bookingQuery,
  quoteStay,
  readBookingUrl,
  roomFits,
  todayInLagos,
  type GuestInput,
} from "@/lib/booking";
import { DatesStep, DetailsStep, ExtrasStep, RoomStep, SentStep } from "./steps";
import { StepBar } from "./StepBar";
import { StaySummary } from "./StaySummary";

export const STEPS = ["dates", "room", "extras", "details", "sent"] as const;
export type Step = (typeof STEPS)[number];
export type SentBooking = Extract<BookingResult, { ok: true }>;

const EMPTY_GUEST: GuestInput = { name: "", phone: "", email: "", arrival: "", notes: "" };

/**
 * The stay lives in the URL, so refresh, Back and shared links work.
 * Guest details stay in memory only and never reach the URL.
 */
export function BookingFlow() {
  const params = useSearchParams();
  const [today] = useState(() => todayInLagos());
  const [guest, setGuest] = useState(EMPTY_GUEST);
  const [sent, setSent] = useState<SentBooking | null>(null);

  const { dates, party, room, extras, promo } = readBookingUrl(params, today);
  const roomOk = room !== null && roomFits(room, party);

  // The furthest step the current choices allow, whatever the URL asks for.
  const asked = params.get("step");
  let step: Step = "room";
  if (!dates || asked === "dates") step = "dates";
  else if (asked === "sent" && sent) step = "sent";
  else if (roomOk && asked === "extras") step = "extras";
  else if (roomOk && (asked === "details" || asked === "sent")) step = "details";

  const index = STEPS.indexOf(step);
  const [track, setTrack] = useState({ index, direction: 1 });
  if (track.index !== index) setTrack({ index, direction: index > track.index ? 1 : -1 });

  // After a step change, bring its heading into view and give it focus.
  const top = useRef<HTMLDivElement>(null);
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    const { current } = top;
    if (current && current.getBoundingClientRect().top < 0) current.scrollIntoView({ block: "start" });
  }, [step]);

  type Change = Partial<Omit<Parameters<typeof bookingQuery>[0], "step">> & { step?: Step };
  const go = ({ step: next = step, ...change }: Change, mode: "push" | "replace" = "push") => {
    const url = `/booking${bookingQuery({ dates, party, room: room?.slug, extras, promo, ...change, step: next })}`;
    if (mode === "push") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  };

  const quote = dates && room && roomOk ? quoteStay(room, { ...dates, ...party }, extras) : null;

  const content = () => {
    if (step === "dates" || !dates) {
      return (
        <DatesStep
          dates={dates}
          party={party}
          room={room}
          onParty={(value) => go({ party: value }, "replace")}
          onDates={(value) => go({ dates: value, step: roomOk ? "extras" : "room" })}
        />
      );
    }
    if (step === "room" || !room || !quote) {
      return (
        <RoomStep
          stay={{ ...dates, ...party }}
          selected={room?.slug ?? null}
          onAddRoom={() => go({ party: { ...party, rooms: party.rooms + 1 } }, "replace")}
          onChoose={(slug) => go({ room: slug, step: "extras" })}
        />
      );
    }
    if (step === "sent" && sent) return <SentStep sent={sent} guestName={guest.name} />;
    if (step === "extras") {
      return (
        <ExtrasStep
          stay={{ ...dates, ...party }}
          selected={extras}
          total={quote.total}
          onChange={(value) => go({ extras: value }, "replace")}
          onNext={() => go({ step: "details" })}
        />
      );
    }
    return (
      <DetailsStep
        guest={guest}
        onGuest={setGuest}
        promo={promo}
        total={quote.total}
        request={{ ...dates, ...party, room: room.slug, extras }}
        onSent={(result, code) => {
          setSent(result);
          go({ promo: code, step: "sent" }, "replace");
        }}
      />
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={top} className="scroll-mt-28">
        <StepBar
          current={step}
          canOpen={(target) =>
            step !== "sent" &&
            target !== "sent" &&
            (target === "dates" || (dates !== null && (target === "room" || roomOk)))
          }
          onOpen={(target) => go({ step: target })}
        />
        <div
          className={`mt-10 grid items-start gap-10 lg:gap-14 ${step === "dates" ? "" : "lg:grid-cols-[1fr_22rem]"}`}
        >
          <div className="min-w-0 overflow-x-clip px-1 -mx-1">
            <AnimatePresence mode="wait" initial={false} custom={track.direction}>
              <motion.div
                key={step}
                custom={track.direction}
                variants={{
                  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
                  still: { opacity: 1, x: 0 },
                  leave: (direction: number) => ({ opacity: 0, x: direction * -32 }),
                }}
                initial="enter"
                animate="still"
                exit="leave"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {content()}
              </motion.div>
            </AnimatePresence>
          </div>
          {step !== "dates" && dates ? (
            <StaySummary
              dates={dates}
              party={party}
              room={roomOk ? room : null}
              quote={quote}
              promo={promo}
              locked={step === "sent"}
              onDates={(value) => go({ dates: value }, "replace")}
              onParty={(value) => go({ party: value }, "replace")}
              onChangeRoom={() => go({ step: "room" })}
            />
          ) : null}
        </div>
      </div>
    </MotionConfig>
  );
}
