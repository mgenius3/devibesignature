"use client";

import { Car, Check, Clock, Coffee, Copy, MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, useTransition } from "react";
import { sendBookingRequest } from "@/app/booking/actions";
import { roomFacts } from "@/components/rooms/RoomCard";
import { InstagramIcon, Star } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { SampleTag } from "@/components/ui/SampleTag";
import { extraPriceLabel, extras as allExtras } from "@/content/extras";
import { rooms, type Room } from "@/content/rooms";
import { instagramMessageUrl, venues } from "@/content/site";
import {
  cleanPromo,
  describeParty,
  extraAmount,
  formatNaira,
  guestSchema,
  LIMITS,
  nightsBetween,
  plural,
  quoteStay,
  roomFits,
  type BookingRequestInput,
  type Dates,
  type GuestInput,
  type Party,
  type Stay,
} from "@/lib/booking";
import type { SentBooking } from "./BookingFlow";
import { Calendar } from "./Calendar";
import { GuestField } from "./GuestField";

function StepTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="title-md">{title}</h2>
      {children ? <p className="mt-2 max-w-[40rem] text-mist">{children}</p> : null}
    </div>
  );
}

/* ---------- 1. dates ---------- */

export function DatesStep({
  dates,
  party,
  room,
  onParty,
  onDates,
}: {
  dates: Dates | null;
  party: Party;
  room: Room | null;
  onParty: (party: Party) => void;
  onDates: (dates: Dates) => void;
}) {
  return (
    <div className="mx-auto max-w-[46rem]">
      <StepTitle title="When are you coming?">
        {room ? `You are booking the ${room.name}. ` : null}Choose your dates and who is staying.
      </StepTitle>
      <div className="card p-5 sm:p-8">
        <div className="mb-7 rounded-control border border-line bg-night/40 sm:w-80">
          <GuestField value={party} onChange={onParty} />
        </div>
        <Calendar value={dates} onSave={onDates} />
      </div>
    </div>
  );
}

/* ---------- 2. room ---------- */

export function RoomStep({
  stay,
  selected,
  onChoose,
  onAddRoom,
}: {
  stay: Stay;
  selected: string | null;
  onChoose: (slug: string) => void;
  onAddRoom: () => void;
}) {
  const fitting = rooms.filter((room) => roomFits(room, stay));
  const tooSmall = rooms.filter((room) => !roomFits(room, stay));
  const canAddRoom = stay.rooms < Math.min(LIMITS.maxRooms, stay.adults);
  const nights = nightsBetween(stay.checkIn, stay.checkOut);

  return (
    <div>
      <StepTitle title="Choose your room">
        {fitting.length
          ? `These fit ${describeParty(stay)}. Prices are for ${plural(nights, "night")}.`
          : `No single choice fits ${describeParty(stay)}.`}
      </StepTitle>

      <ul className="space-y-5">
        {fitting.map((room) => {
          const isSelected = room.slug === selected;
          return (
            <li
              key={room.slug}
              className={`card card-lit group grid overflow-hidden md:grid-cols-[17rem_1fr] ${isSelected ? "border-red!" : ""}`}
            >
              <Photo
                photo={room.photos[0]}
                sizes="(min-width: 48rem) 17rem, 92vw"
                decorative
                className="photo-zoom aspect-[16/9] md:aspect-auto md:min-h-60"
              />
              <div className="flex flex-col p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-2xl">{room.name}</h3>
                  <SampleTag show={room.sample} className="mt-1.5" />
                </div>
                <p className="mt-1.5 text-mist">{room.summary}</p>
                <p className="mt-2 text-sm text-mist">{roomFacts(room).join(", ")}</p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
                  <p>
                    <span className="block text-xl font-semibold tabular-nums">
                      {formatNaira(quoteStay(room, stay, []).total)}
                    </span>
                    <span className="text-sm text-mist">
                      {formatNaira(room.pricePerNight)} a night{stay.rooms > 1 ? ", per room" : ""}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onChoose(room.slug)}
                    aria-label={isSelected ? `Keep ${room.name}` : `Choose ${room.name}`}
                    className={`btn btn-sm ${isSelected ? "btn-dark" : "btn-red"}`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="size-4" /> Keep this room
                      </>
                    ) : (
                      "Choose room"
                    )}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {tooSmall.length ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line p-5">
          <p className="max-w-md text-mist">
            {fitting.length ? "Too small for your group: " : "Each of these takes fewer guests: "}
            {tooSmall.map((room) => `${room.name} (up to ${room.maxGuests})`).join(", ")}.
          </p>
          {canAddRoom ? (
            <button type="button" onClick={onAddRoom} className="btn btn-dark btn-sm">
              Add another room
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* ---------- 3. extras ---------- */

const extraIcons = { coffee: Coffee, car: Car, clock: Clock, sparkles: Sparkles };

export function ExtrasStep({
  stay,
  selected,
  total,
  onChange,
  onNext,
}: {
  stay: Stay;
  selected: string[];
  total: number;
  onChange: (ids: string[]) => void;
  onNext: () => void;
}) {
  return (
    <div>
      <StepTitle title="Add anything you like">All optional. You can change these when we confirm your stay.</StepTitle>
      <ul className="grid gap-4 sm:grid-cols-2">
        {allExtras.map((extra) => {
          const Icon = extraIcons[extra.icon];
          return (
            <li key={extra.id}>
              <label className="card flex h-full cursor-pointer flex-col p-5 transition-colors has-checked:border-red has-checked:shadow-[0_0_3rem_-1.25rem_rgb(214_39_39/0.9)] has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-red-soft">
                <span className="flex items-center justify-between">
                  <Icon className="size-5 text-red-lit" strokeWidth={1.8} />
                  <span className="flex items-center gap-3">
                    <SampleTag show={extra.sample} />
                    <input
                      type="checkbox"
                      checked={selected.includes(extra.id)}
                      onChange={(event) =>
                        onChange(
                          event.target.checked
                            ? [...selected, extra.id]
                            : selected.filter((id) => id !== extra.id),
                        )
                      }
                      className="size-5 accent-red outline-none"
                    />
                  </span>
                </span>
                <span className="mt-4 text-lg font-semibold">{extra.name}</span>
                <span className="mt-1 text-mist">{extra.description}</span>
                <span className="mt-auto pt-5">
                  <span className="font-semibold tabular-nums">{formatNaira(extraAmount(extra, stay))}</span>{" "}
                  <span className="text-sm text-mist">
                    {extra.per === "stay" ? "per stay" : `total, ${formatNaira(extra.price)} ${extraPriceLabel[extra.per]}`}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <NextRow total={total}>
        <button type="button" onClick={onNext} className="btn btn-red w-full sm:w-auto">
          {selected.length ? "Continue" : "Continue without extras"}
        </button>
      </NextRow>
    </div>
  );
}

function NextRow({ total, children }: { total: number; children: React.ReactNode }) {
  return (
    <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="lg:invisible">
        <span className="text-mist">Estimated total</span>{" "}
        <span className="text-lg font-semibold tabular-nums">{formatNaira(total)}</span>
      </p>
      {children}
    </div>
  );
}

/* ---------- 4. details ---------- */

const ARRIVALS = ["I do not know yet", "Before 12 noon", "12 noon to 3 pm", "3 pm to 6 pm", "6 pm to 9 pm", "After 9 pm"];

export function DetailsStep({
  guest,
  onGuest,
  promo,
  total,
  request,
  onSent,
}: {
  guest: GuestInput;
  onGuest: (guest: GuestInput) => void;
  promo: string;
  total: number;
  request: Omit<BookingRequestInput, "guest" | "promo">;
  onSent: (result: SentBooking, promo: string) => void;
}) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [code, setCode] = useState(promo);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [pending, startSending] = useTransition();

  const showErrors = (next: Record<string, string>) => {
    setErrors(next);
    const first = ["name", "phone", "email", "arrival", "notes"].find((name) => next[name]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setProblem(null);
    const checked = guestSchema.safeParse(guest);
    if (!checked.success) {
      const next: Record<string, string> = {};
      for (const issue of checked.error.issues) next[String(issue.path[0])] ??= issue.message;
      showErrors(next);
      return;
    }
    setErrors({});
    const trap = String(new FormData(event.currentTarget).get("company") ?? "");
    const promoCode = cleanPromo(code);
    startSending(async () => {
      try {
        const result = await sendBookingRequest({ ...request, promo: promoCode, guest: checked.data }, trap);
        if (result.ok) {
          onSent(result, promoCode);
          return;
        }
        setProblem(result.message);
        showErrors(
          Object.fromEntries(Object.entries(result.fields).map(([path, message]) => [path.replace("guest.", ""), message])),
        );
      } catch {
        setProblem("We could not reach our server, so nothing was sent. Check your connection and try again.");
      }
    });
  };

  const field = (name: keyof GuestInput) => ({
    id: `${id}-${name}`,
    name,
    value: guest[name] ?? "",
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      onGuest({ ...guest, [name]: event.target.value });
      if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
    },
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    className: "field",
  });
  const label = (name: keyof GuestInput, text: string, optional = false) => (
    <label htmlFor={`${id}-${name}`} className="mb-2 block font-medium">
      {text} {optional ? <span className="font-normal text-mist">(optional)</span> : null}
    </label>
  );
  const error = (name: keyof GuestInput) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-2 text-[0.9375rem] text-red-soft">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={form} noValidate onSubmit={submit}>
      <StepTitle title="Who should we expect?">We use these details to confirm your stay, and for nothing else.</StepTitle>
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {label("name", "Full name")}
          <input type="text" autoComplete="name" required {...field("name")} />
          {error("name")}
        </div>
        <div>
          {label("phone", "Phone or WhatsApp")}
          <input type="tel" autoComplete="tel" inputMode="tel" required {...field("phone")} />
          {error("phone")}
        </div>
        <div>
          {label("email", "Email")}
          <input type="email" autoComplete="email" inputMode="email" required {...field("email")} />
          {error("email")}
        </div>
        <div>
          {label("arrival", "Arrival time", true)}
          <select {...field("arrival")}>
            <option value="">Choose a time</option>
            {ARRIVALS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {error("arrival")}
        </div>
        <div>
          <label htmlFor={`${id}-promo`} className="mb-2 block font-medium">
            Offer code <span className="font-normal text-mist">(optional)</span>
          </label>
          <input
            id={`${id}-promo`}
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            maxLength={20}
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          {label("notes", "Anything we should know?", true)}
          <textarea rows={4} {...field("notes")} />
          {error("notes")}
        </div>
        <div aria-hidden className="absolute -left-[200vw] h-px w-px overflow-hidden">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {problem ? (
        <p role="alert" className="mt-6 rounded-control border border-red bg-red/15 px-4 py-3">
          {problem}
        </p>
      ) : null}

      <NextRow total={total}>
        <button type="submit" aria-disabled={pending} className="btn btn-red w-full aria-disabled:opacity-70 sm:w-auto">
          {pending ? (
            <>
              <Star className="size-4 motion-safe:animate-spin" /> Sending your request
            </>
          ) : (
            "Send booking request"
          )}
        </button>
      </NextRow>
    </form>
  );
}

/* ---------- 5. result: says exactly what did and did not happen ---------- */

export function SentStep({ sent, guestName }: { sent: SentBooking; guestName: string }) {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const delivered = sent.delivery === "sent";
  const firstName = guestName.trim().split(/\s+/)[0];

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(sent.text);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

  return (
    <div role="status">
      <span className="grid size-16 place-items-center rounded-full bg-[radial-gradient(circle,rgb(214_39_39/0.45),rgb(214_39_39/0.1)_70%)] text-red-lit">
        <Star className="size-7" />
      </span>
      <h2 className="title-lg mt-6">
        {delivered ? `Thank you, ${firstName}. We have your request.` : "One more step: send it to us"}
      </h2>
      <p className="mt-4 max-w-[38rem] text-lg text-mist">
        {delivered
          ? "Our team will check your dates and contact you by phone or email to confirm your stay. Your room is not booked until we do."
          : sent.delivery === "failed"
            ? "Your request is ready, but we could not deliver it from here, so the hotel has not received it. Please send it to us yourself:"
            : "Your request is ready, but the hotel has not received it yet. Please send it to us yourself:"}
      </p>
      <p className="mt-6">
        <span className="text-mist">Your reference</span>{" "}
        <span className="ml-1 text-xl font-semibold tracking-wide">{sent.reference}</span>
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {sent.whatsappUrl ? (
          <a
            href={sent.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className={`btn ${delivered ? "btn-dark" : "btn-red"}`}
          >
            <MessageCircle className="size-5" /> {delivered ? "Follow up on WhatsApp" : "Send on WhatsApp"}
          </a>
        ) : null}
        <button
          type="button"
          onClick={copyRequest}
          className={`btn ${!delivered && !sent.whatsappUrl ? "btn-red" : "btn-dark"}`}
        >
          {copy === "copied" ? <Check className="size-5" /> : <Copy className="size-5" />}
          {copy === "copied" ? "Request copied" : "Copy my request"}
        </button>
        {!delivered ? (
          <a href={instagramMessageUrl(venues.hotel.handle)} target="_blank" rel="noreferrer" className="btn btn-dark">
            <InstagramIcon /> Paste it to us on Instagram
          </a>
        ) : null}
      </div>
      {copy === "failed" ? (
        <p className="mt-4 text-red-soft">Your browser blocked copying. Select the text below and copy it instead.</p>
      ) : null}

      <details open={!delivered} className="mt-8 rounded-card border border-line">
        <summary className="px-5 py-4 font-semibold">What your request says</summary>
        <pre className="border-t border-line px-5 py-4 font-sans text-[0.9375rem] leading-relaxed whitespace-pre-wrap break-words text-mist">
          {sent.text}
        </pre>
      </details>

      <Link href="/" className="link mt-8 inline-flex min-h-11 items-center">
        Back to home
      </Link>
    </div>
  );
}
