import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SlidingWord } from "@/components/motion/SlidingWord";
import { Glow } from "@/components/ui/Glow";
import { Headline } from "@/components/ui/Headline";
import { InstagramIcon, Star } from "@/components/ui/Icons";
import { Photo, type PhotoTone } from "@/components/ui/Photo";
import type { PhotoKey } from "@/content/photos";
import { instagramMessageUrl, instagramUrl, venues, type VenueKey } from "@/content/site";

export type VenueContent = {
  venue: Exclude<VenueKey, "hotel">;
  title: string;
  /** One word from the title, shown in red. */
  redWord: string;
  intro: string;
  /** Large faint word that slides behind the story. */
  backdropWord: string;
  hero: PhotoKey;
  heroPosition?: string;
  storyTitle: string;
  story: string[];
  storyPhoto: PhotoKey;
  storyInset: PhotoKey;
  storyInsetTone?: PhotoTone;
  points: { title: string; text: string }[];
  photos: [PhotoKey, PhotoKey, PhotoKey];
  next: { venue: VenueKey; href: string; photo: PhotoKey }[];
};

export function VenuePage({ content }: { content: VenueContent }) {
  const venue = venues[content.venue];

  return (
    <>
      <section className="relative isolate flex min-h-[92svh] items-end">
        <div className="hero-fade absolute inset-0 -z-10 overflow-hidden">
          <Photo
            photo={content.hero}
            sizes="100vw"
            eager
            decorative
            position={content.heroPosition}
            className="hero-scroll h-full"
          />
          <div className="absolute inset-0 bg-linear-to-t from-night via-night/55 via-45% to-night/60" />
          <div className="absolute inset-0 bg-linear-to-r from-night/85 via-night/35 to-transparent" />
        </div>
        <div className="shell pt-40 pb-16 md:pb-24">
          <Image
            src={venue.logo}
            alt=""
            width={venue.logoWidth}
            height={venue.logoHeight}
            sizes="112px"
            className="h-auto w-20 md:w-24"
          />
          <p className="mt-6 text-lg font-semibold">{venue.name}</p>
          <h1 className="title-xl mt-2 max-w-[20ch]">
            <Headline title={content.title} redWord={content.redWord} />
          </h1>
          <p className="mt-8 max-w-[36rem] text-lg text-[#dcd9df] md:text-xl">{content.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={instagramMessageUrl(venue.handle)} target="_blank" rel="noreferrer" className="btn btn-red">
              {venue.action} on Instagram
            </a>
            <a href={instagramUrl(venue.handle)} target="_blank" rel="noreferrer" className="btn btn-dark">
              <InstagramIcon /> @{venue.handle}
            </a>
          </div>
        </div>
      </section>

      <section className="section-y relative">
        <Glow x={90} y={40} width="60rem" strength={0.65} />
        <SlidingWord word={content.backdropWord} y={50} />
        <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div className="relative pr-8 pb-14 max-lg:order-2 md:pr-16">
            <Photo
              photo={content.storyPhoto}
              sizes="(min-width: 64rem) 42vw, 90vw"
              className="doorway photo-drift aspect-[4/5]"
            />
            <Photo
              photo={content.storyInset}
              tone={content.storyInsetTone}
              sizes="(min-width: 64rem) 20vw, 45vw"
              className="absolute! right-0 bottom-0 aspect-[4/5] w-[46%] rounded-card border border-line shadow-[0_0_6rem_-1rem_rgb(214_39_39/0.6)]"
            />
          </div>
          <div>
            <h2 className="title-lg">{content.storyTitle}</h2>
            <div className="mt-6 max-w-[34rem] space-y-4 text-lg text-mist">
              {content.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-10 space-y-6">
              {content.points.map(({ title, text }) => (
                <li key={title} className="flex gap-4">
                  <Star className="mt-1.5 size-4 shrink-0 text-red-lit" />
                  <div>
                    <h3 className="font-sans text-lg leading-snug font-semibold">{title}</h3>
                    <p className="text-mist">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative">
        <Glow x={6} y={50} width="54rem" strength={0.55} />
        <div className="shell relative grid grid-cols-2 gap-3 md:h-[32rem] md:grid-cols-[1.5fr_1fr_1fr] md:gap-5">
          {content.photos.map((photo, i) => (
            <Photo
              key={photo}
              photo={photo}
              sizes={i === 0 ? "(min-width: 48rem) 44vw, 92vw" : "(min-width: 48rem) 28vw, 45vw"}
              className={`photo-zoom rounded-card md:aspect-auto ${i === 0 ? "col-span-2 aspect-[16/10] md:col-span-1" : "aspect-[3/4]"}`}
            />
          ))}
        </div>
      </section>

      <section className="section-y relative">
        <Glow x={94} y={70} width="56rem" strength={0.55} />
        <div className="shell relative">
          <h2 className="title-lg">There is more to De Vibe</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {content.next.map(({ venue: key, href, photo }) => (
              <article
                key={key}
                className="card card-lit group relative isolate flex min-h-80 items-end overflow-hidden p-7 md:p-9"
              >
                <Photo
                  photo={photo}
                  sizes="(min-width: 48rem) 40rem, 92vw"
                  decorative
                  className="photo-zoom absolute! inset-0 -z-10"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/50 to-transparent" />
                <div className="flex w-full items-end justify-between gap-5">
                  <div>
                    <h3 className="title-md">
                      <Link href={href} className="after:absolute after:inset-0">
                        {venues[key].name}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-sm text-[#dcd9df]">{venues[key].summary}</p>
                  </div>
                  <ArrowRight className="size-5 shrink-0 text-red-soft transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
