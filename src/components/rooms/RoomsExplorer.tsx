"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { rooms } from "@/content/rooms";
import { plural } from "@/lib/booking";
import { RoomCard } from "./RoomCard";

const largest = Math.max(...rooms.map((room) => room.maxGuests));
const options = [0, ...Array.from({ length: largest - 1 }, (_, i) => i + 2)];

export function RoomsExplorer() {
  const [guests, setGuests] = useState(0);
  const shown = rooms.filter((room) => room.maxGuests >= guests);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter by number of guests" className="flex flex-wrap gap-2">
          {options.map((count) => (
            <button
              key={count}
              type="button"
              aria-pressed={guests === count}
              onClick={() => setGuests(count)}
              className="relative min-h-11 rounded-control border border-line px-4 text-[0.9375rem] text-mist transition-colors hover:text-white aria-pressed:text-white"
            >
              {guests === count ? (
                <motion.span
                  layoutId="room-filter"
                  className="absolute -inset-px rounded-control border border-red bg-red/20 shadow-[0_0_1.75rem_-0.5rem_rgb(214_39_39/0.9)]"
                />
              ) : null}
              <span className="relative">{count === 0 ? "All rooms" : `${count} guests`}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-mist">
          {plural(shown.length, "room")}
        </p>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((room) => (
            <motion.li
              key={room.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              <RoomCard room={room} sizes="(min-width: 64rem) 26rem, (min-width: 40rem) 46vw, 92vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
