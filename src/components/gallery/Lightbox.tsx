"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { Modal } from "@/components/ui/Modal";
import { getPhoto, type PhotoKey } from "@/content/photos";

const control =
  "grid size-12 place-items-center rounded-control border border-line bg-night/70 transition-colors hover:border-red";

export function Lightbox({
  photos,
  index,
  onChange,
}: {
  photos: PhotoKey[];
  /** null when closed */
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const move = (by: number) => {
    if (index !== null) onChange((index + by + photos.length) % photos.length);
  };
  const photo = index === null ? null : getPhoto(photos[index]);

  return (
    <Modal
      open={photo !== null}
      onClose={() => onChange(null)}
      label="Photo viewer"
      variant="full"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
    >
      {photo && index !== null ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-4 md:px-8">
            <p className="text-mist tabular-nums">
              {index + 1} of {photos.length}
            </p>
            <button type="button" aria-label="Close photo viewer" onClick={() => onChange(null)} className={control}>
              <X className="size-5" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image
              key={photos[index]}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              className="object-contain motion-safe:animate-[fade-in_0.35s]"
            />
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-5 md:px-8">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={control}>
              <ChevronLeft className="size-5" />
            </button>
            <p aria-live="polite" className="text-center text-[#dcd9df]">
              {photo.alt}
            </p>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className={control}>
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
