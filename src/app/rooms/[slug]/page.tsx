import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RoomBookingCard } from "@/components/rooms/RoomBookingCard";
import { RoomCard, roomFacts } from "@/components/rooms/RoomCard";
import { RoomGallery } from "@/components/rooms/RoomGallery";
import { Glow } from "@/components/ui/Glow";
import { Star } from "@/components/ui/Icons";
import { SampleTag } from "@/components/ui/SampleTag";
import { getPhoto } from "@/content/photos";
import { getRoom, rooms } from "@/content/rooms";

export const generateStaticParams = () => rooms.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const room = getRoom((await params).slug);
  if (!room) return { title: "Room not found" };
  return {
    title: room.name,
    description: room.summary,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: { images: [getPhoto(room.photos[0]).src.src] },
  };
}

// The whole page depends on which room it is, so there is no shared shell to show first. Reading the room up here
// keeps the page complete without JavaScript. RoomCard prefetches these pages. Unknown rooms get the not-found page with
// a noindex tag; Next.js answers those with status 200 because the response has already started.
export const instant = false;

export default async function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  const room = getRoom((await params).slug);
  if (!room) notFound();
  const others = rooms.filter((other) => other.slug !== room.slug).slice(0, 3);

  return (
    <>
      <section className="relative pt-28 md:pt-32">
        <Glow x={50} y={0} width="84rem" height="44rem" strength={0.7} />
        <div className="shell relative">
          <Link
            href="/rooms"
            className="-ml-1 inline-flex min-h-11 items-center gap-1 text-mist transition-colors hover:text-white"
          >
            <ChevronLeft className="size-4" /> All rooms
          </Link>
          <div className="mt-3 mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="title-lg">{room.name}</h1>
              <p className="mt-3 text-mist">{roomFacts(room).join(", ")}</p>
            </div>
            <SampleTag show={room.sample} />
          </div>
          <RoomGallery photos={room.photos} />
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <Glow x={0} y={70} width="54rem" strength={0.5} />
        <div className="shell relative grid items-start gap-12 lg:grid-cols-[1fr_25rem] lg:gap-20">
          <div>
            <p className="title-md font-display leading-snug">{room.summary}</p>
            <p className="mt-5 max-w-[42rem] text-lg text-mist">{room.description}</p>
            <h2 className="mt-12 text-2xl">In the room</h2>
            <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {room.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3.5 border-t border-line py-4">
                  <Star className="size-3 shrink-0 text-red-lit" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-28">
            <RoomBookingCard room={room} />
          </div>
        </div>
      </section>

      <section className="relative pb-[clamp(4.5rem,9vw,8rem)]">
        <Glow x={96} y={50} width="48rem" strength={0.5} />
        <div className="shell relative">
          <h2 className="title-lg">Other rooms</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <RoomCard room={other} sizes="(min-width: 64rem) 26rem, (min-width: 40rem) 46vw, 92vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
