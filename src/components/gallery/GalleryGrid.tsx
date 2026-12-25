"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { photos, type GalleryGroup, type Photo, type PhotoKey } from "@/content/photos";
import { plural } from "@/lib/booking";
import { Lightbox } from "./Lightbox";

const filters: { value: GalleryGroup | "all"; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "stay", label: "Stay" },
  { value: "dine", label: "Dine" },
  { value: "unwind", label: "Unwind" },
];

// Mix the groups so "Everything" does not read as three blocks.
const groups = (["stay", "dine", "unwind"] as const).map((group) =>
  (Object.entries(photos) as [PhotoKey, Photo][]).filter(([, photo]) => photo.group === group).map(([key]) => key),
);
const mixed = Array.from({ length: Math.max(...groups.map((keys) => keys.length)) })
  .flatMap((_, i) => groups.map((keys) => keys[i]))
  .filter((key): key is PhotoKey => Boolean(key));

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryGroup | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = mixed.filter((key) => filter === "all" || (photos[key] as Photo).group === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="relative min-h-11 rounded-control border border-line px-4 text-[0.9375rem] text-mist transition-colors hover:text-white aria-pressed:text-white"
            >
              {filter === value ? (
                <motion.span
                  layoutId="gallery-filter"
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -inset-px rounded-control border border-red bg-red/20 shadow-[0_0_1.75rem_-0.5rem_rgb(214_39_39/0.9)]"
                />
              ) : null}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-mist">
          {plural(shown.length, "photo")}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8 columns-2 gap-3 md:gap-5 lg:columns-3"
        >
          {shown.map((key, i) => (
            <li key={key} className="mb-3 break-inside-avoid md:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${photos[key].alt}`}
                className="photo photo-zoom block w-full rounded-card"
              >
                <Image
                  src={photos[key].src}
                  alt=""
                  sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 31vw, 46vw"
                  placeholder="blur"
                  className="h-auto w-full"
                />
              </button>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
      <Lightbox photos={shown} index={open} onChange={setOpen} />
    </MotionConfig>
  );
}
