import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { SampleTag } from "@/components/ui/SampleTag";
import type { Room } from "@/content/rooms";
import { formatNaira } from "@/lib/booking";

export const roomFacts = (room: Room) => [`Up to ${room.maxGuests} guests`, `${room.sizeSqm} m²`, room.bed];

export function RoomCard({ room, sizes }: { room: Room; sizes: string }) {
  return (
    <article className="card card-lit group flex h-full flex-col">
      <Photo
        photo={room.photos[0]}
        sizes={sizes}
        decorative
        className="photo-zoom aspect-[4/3] rounded-t-[calc(var(--radius-card)-1px)]"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-2xl">
            <Link
              href={`/rooms/${room.slug}`}
              prefetch
              className="after:absolute after:inset-0 after:rounded-card"
            >
              {room.name}
            </Link>
          </h3>
          <SampleTag show={room.sample} className="mt-1.5 shrink-0" />
        </div>
        <p className="mt-2 text-mist">{room.summary}</p>
        <p className="mt-3 text-sm text-mist">{roomFacts(room).join(", ")}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <p>
            <span className="text-xl font-semibold tabular-nums">{formatNaira(room.pricePerNight)}</span>{" "}
            <span className="text-sm text-mist">a night</span>
          </p>
          <ArrowUpRight
            aria-hidden
            className="size-5 text-red-soft transition-transform duration-500 ease-out-soft group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>
    </article>
  );
}
