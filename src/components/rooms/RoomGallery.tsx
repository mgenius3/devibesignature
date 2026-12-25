"use client";

import { Expand } from "lucide-react";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Photo } from "@/components/ui/Photo";
import { getPhoto, type PhotoKey } from "@/content/photos";

export function RoomGallery({ photos }: { photos: PhotoKey[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const [main, ...rest] = photos;

  return (
    <>
      <div className="grid gap-3 md:h-[min(38rem,68vh)] md:grid-cols-[2.2fr_1fr] md:gap-4">
        <button
          type="button"
          onClick={() => setIndex(0)}
          aria-label={`Open photo: ${getPhoto(main).alt}`}
          className="group relative aspect-[4/3] overflow-hidden rounded-card md:aspect-auto"
        >
          <Photo photo={main} sizes="(min-width: 48rem) 66vw, 92vw" eager decorative className="photo-zoom h-full" />
          <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-control border border-line bg-night/80 px-3.5 py-2 text-sm font-medium">
            <Expand className="size-4" /> View photos
          </span>
        </button>
        <div className="grid min-h-0 auto-rows-fr grid-cols-3 gap-3 md:grid-cols-1 md:gap-4">
          {rest.map((photo, i) => (
            <button
              key={photo}
              type="button"
              onClick={() => setIndex(i + 1)}
              aria-label={`Open photo: ${getPhoto(photo).alt}`}
              className="aspect-square overflow-hidden rounded-card md:aspect-auto md:min-h-0"
            >
              <Photo photo={photo} sizes="30vw" decorative className="photo-zoom h-full" />
            </button>
          ))}
        </div>
      </div>
      <Lightbox photos={photos} index={index} onChange={setIndex} />
    </>
  );
}
