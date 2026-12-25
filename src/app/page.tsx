import { ArrowRight, Bell, Car, MapPin, Shield, Shirt, Snowflake, Wifi } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingBar } from "@/components/booking/BookingBar";
import { Doorways } from "@/components/home/Doorways";
import { RoomCard, roomFacts } from "@/components/rooms/RoomCard";
import { SlidingWord } from "@/components/motion/SlidingWord";
import { Glow } from "@/components/ui/Glow";
import { Star } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { SampleTag } from "@/components/ui/SampleTag";
import { amenities } from "@/content/amenities";
import { offers } from "@/content/offers";
import { photos, type PhotoKey } from "@/content/photos";
import { rooms } from "@/content/rooms";
import { fullAddress, instagramUrl, mapUrl, site, venues } from "@/content/site";
import { bookingQuery, formatNaira } from "@/lib/booking";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const promises = [
  { title: "Calm by design", text: "Dark, quiet tones and low light set a restful mood." },
  { title: "Seamless service", text: "Swift, intentional hospitality without endless waiting." },
  { title: "Accessible luxury", text: "A space that reflects your taste, without the inflated price tag." },
];

const amenityIcons = { wifi: Wifi, bell: Bell, car: Car, snowflake: Snowflake, shirt: Shirt, shield: Shield };

const strip: { photo: PhotoKey; className: string }[] = [
  { photo: "roomOnyx", className: "col-span-2 aspect-[16/10] lg:col-span-5 lg:aspect-auto" },
  { photo: "loungePour", className: "aspect-[3/4] lg:col-span-2 lg:aspect-auto" },
  { photo: "loungeTable", className: "aspect-[3/4] lg:col-span-3 lg:aspect-auto" },
  { photo: "bathStone", className: "col-span-2 aspect-[16/10] lg:col-span-2 lg:aspect-auto" },
];

// Real details only. Sample rooms and prices are left out on purpose.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: venues.hotel.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: `${site.address.area}, ${site.address.city}`,
    addressCountry: "NG",
  },
  sameAs: Object.values(venues).map((venue) => instagramUrl(venue.handle)),
  ...(site.phone ? { telephone: site.phone } : {}),
};

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col">
      <div className="hero-fade absolute inset-0 overflow-hidden">
        <div className="hero-scroll absolute inset-0">
          <div className="hero-seam absolute inset-y-[-10%] left-1/2 w-[70rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(236_58_53/0.95),rgb(154_35_32/0.5)_45%,transparent)]" />
          <div className="hero-room absolute inset-0">
            <Photo photo="suiteNoir" sizes="100vw" eager decorative tone="deep" position="50% 42%" className="h-full" />
            {/* Red light spilling from the ceiling and both sides, then everything falls back to black. */}
            <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_0%,rgb(200_26_24),transparent),radial-gradient(42%_90%_at_0%_55%,rgb(200_26_24),transparent),radial-gradient(42%_90%_at_100%_55%,rgb(200_26_24),transparent)] mix-blend-color" />
            <div className="absolute inset-0 bg-[radial-gradient(30%_70%_at_100%_45%,rgb(40_8_10),transparent)] mix-blend-multiply" />
            <div className="absolute inset-0 bg-[radial-gradient(62%_34%_at_50%_-3%,rgb(210_32_30/0.6),rgb(120_22_23/0.26)_55%,transparent)] mix-blend-screen" />
            <div className="absolute inset-0 bg-[radial-gradient(30%_56%_at_0%_62%,rgb(170_30_28/0.42),transparent),radial-gradient(30%_56%_at_100%_62%,rgb(170_30_28/0.42),transparent)] mix-blend-screen" />
            <div className="absolute inset-0 bg-[radial-gradient(52%_40%_at_50%_46%,rgb(13_14_16/0.72),transparent)]" />
            <div className="absolute inset-0 bg-linear-to-b from-night/90 via-transparent via-32% to-night" />
          </div>
        </div>
      </div>

      <div className="shell relative flex flex-1 flex-col items-center justify-center pt-28 pb-10 text-center">
        <h1 className="hero-in title-xl max-w-[17ch]">
          <span className="signed">Rest,</span> the way it should feel
        </h1>
        <p className="hero-in mt-8 max-w-[34rem] text-lg text-[#dcd9df] md:text-xl" style={{ "--i": 1 } as React.CSSProperties}>
          A calm, premium stay in Lagos, made for understated luxury and easy relaxation.
        </p>
        <div className="hero-in mt-9 flex flex-wrap justify-center gap-3" style={{ "--i": 2 } as React.CSSProperties}>
          <Link href="/booking" className="btn btn-red">
            Book a stay
          </Link>
          <Link href="/rooms" className="btn btn-dark">
            See the rooms
          </Link>
        </div>
      </div>

      <div className="hero-in shell relative z-30 pb-8 md:pb-12" style={{ "--i": 3 } as React.CSSProperties}>
        <div className="mx-auto max-w-4xl">
          <BookingBar />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const featured = rooms.find((room) => room.featured) ?? rooms[0];
  const others = rooms.filter((room) => room !== featured);
  const beside = others.slice(0, 2);
  const below = others.slice(2);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />

      <section aria-label="What you can do here" className="relative pt-10 md:pt-16">
        <Glow x={2} y={90} width="46rem" strength={0.55} />
        <Doorways />
      </section>

      <section className="section-y relative">
        <Glow x={88} y={45} width="58rem" strength={0.7} />
        <SlidingWord word="Welcome" y={50} from="left" />
        <div className="shell relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <h2 className="title-lg">An open door in Lagos</h2>
            <p className="mt-6 max-w-[34rem] text-lg text-mist">
              The entrance at the heart of our symbol stands for openness: a place where every guest feels welcome and
              valued. The star within it is our aim to give you a stay worth remembering, and the flowing line beneath
              is the smooth, attentive service that gets you there.
            </p>
            <ul className="mt-10 space-y-6">
              {promises.map(({ title, text }) => (
                <li key={title} className="flex gap-4">
                  <Star className="mt-1.5 size-4 shrink-0 text-red-lit" />
                  <div>
                    <h3 className="font-sans text-lg leading-snug font-semibold">{title}</h3>
                    <p className="text-mist">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/about" className="link mt-10 inline-block font-semibold">
              Read our story
            </Link>
          </div>
          <div className="relative pb-14 pl-8 md:pl-16">
            <Photo
              photo="lobbyGlow"
              sizes="(min-width: 64rem) 42vw, 90vw"
              className="doorway photo-drift aspect-[4/5]"
            />
            <Photo
              photo="bedLamp"
              sizes="(min-width: 64rem) 20vw, 45vw"
              className="absolute! bottom-0 left-0 aspect-[4/5] w-[46%] rounded-card border border-line shadow-[0_0_6rem_-1rem_rgb(214_39_39/0.6)]"
            />
          </div>
        </div>
      </section>

      <section className="section-y relative">
        <Glow x={8} y={28} width="64rem" strength={0.6} />
        <Glow x={98} y={86} width="48rem" strength={0.5} />
        <SlidingWord word="Stay" y={14} />
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="title-lg max-w-[19ch]">Rooms for a proper night’s sleep</h2>
            <Link href="/rooms" className="btn btn-dark">
              Compare all rooms <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.62fr_1fr]">
            <article className="card card-lit group flex flex-col">
              <Photo
                photo={featured.photos[0]}
                sizes="(min-width: 64rem) 50rem, 92vw"
                position="50% 78%"
                decorative
                className="photo-zoom aspect-[16/11] flex-1 rounded-t-[calc(var(--radius-card)-1px)]"
              />
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="title-md">
                    <Link href={`/rooms/${featured.slug}`} className="after:absolute after:inset-0 after:rounded-card">
                      {featured.name}
                    </Link>
                  </h3>
                  <SampleTag show={featured.sample} className="mt-1.5" />
                </div>
                <p className="mt-3 max-w-[44rem] text-mist">{featured.description}</p>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-6">
                  <p className="text-sm text-mist">{roomFacts(featured).join(", ")}</p>
                  <div className="flex items-center gap-5">
                    <p>
                      <span className="text-2xl font-semibold tabular-nums">{formatNaira(featured.pricePerNight)}</span>{" "}
                      <span className="text-sm text-mist">a night</span>
                    </p>
                    <Link
                      href={`/booking${bookingQuery({ room: featured.slug })}`}
                      className="btn btn-red btn-sm relative z-10"
                    >
                      Book this room
                    </Link>
                  </div>
                </div>
              </div>
            </article>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {beside.map((room) => (
                <RoomCard key={room.slug} room={room} sizes="(min-width: 64rem) 28rem, (min-width: 40rem) 45vw, 92vw" />
              ))}
            </div>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {below.map((room) => (
              <div key={room.slug} className="reveal">
                <RoomCard room={room} sizes="(min-width: 80rem) 38rem, (min-width: 40rem) 46vw, 92vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell relative grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="title-lg">Looked after, quietly</h2>
            <p className="mt-5 text-mist">The things you should not have to ask for twice.</p>
            <SampleTag show={amenities.some((item) => item.sample)} className="mt-5" />
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {amenities.map(({ name, description, icon }) => {
              const Icon = amenityIcons[icon];
              return (
                <li key={name} className="flex gap-4 border-t border-line py-6">
                  <Icon className="mt-1 size-5 shrink-0 text-red-lit" strokeWidth={1.8} />
                  <div>
                    <h3 className="font-sans text-lg leading-snug font-semibold">{name}</h3>
                    <p className="text-mist">{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(transparent,#000_28%,#000_72%,transparent)]">
          <Photo photo="doorRed" sizes="100vw" decorative className="h-full" />
          <div className="absolute inset-0 bg-[radial-gradient(58%_72%_at_50%_50%,rgb(13_14_16/0.62),rgb(13_14_16/0.25)_60%,rgb(13_14_16/0.85))]" />
        </div>
        <div className="shell flex min-h-[38rem] flex-col items-center justify-center py-32 text-center">
          <p className="font-display title-lg leading-[1.12]">
            <span className="meet-left block">Style without delay.</span>{" "}
            <span className="meet-right block">Distinction without excess.</span>
          </p>
          <p className="mt-6 max-w-[32rem] text-lg text-[#dcd9df]">
            High design, genuine warmth and efficient service, brought together under one roof.
          </p>
        </div>
      </section>

      <section className="section-y relative">
        <Glow x={50} y={12} width="76rem" height="40rem" strength={0.45} />
        <SlidingWord word="Savour" y={16} from="left" />
        <div className="shell relative">
          <h2 className="title-lg max-w-[20ch]">Dinner first. Music after.</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {(
              [
                { key: "restaurant", href: "/restaurant", photo: "diningRed" },
                { key: "lounge", href: "/lounge", photo: "loungeDj" },
              ] as const
            ).map(({ key, href, photo }) => {
              const venue = venues[key];
              return (
                <article key={key} className="card card-lit group relative isolate flex min-h-[32rem] overflow-hidden">
                  <Photo
                    photo={photo}
                    sizes="(min-width: 64rem) 40rem, 92vw"
                    decorative
                    className="photo-zoom absolute! inset-0 -z-10"
                  />
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/45 to-transparent" />
                  <div className="mt-auto p-7 md:p-10">
                    <Image
                      src={venue.logo}
                      alt=""
                      width={venue.logoWidth}
                      height={venue.logoHeight}
                      sizes="72px"
                      className="h-auto w-16"
                    />
                    <h3 className="title-md mt-5">
                      <Link href={href} className="after:absolute after:inset-0">
                        {venue.name}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-md text-[#dcd9df]">{venue.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-red-soft">
                      Step inside
                      <ArrowRight className="size-4 transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative pb-[clamp(4.5rem,9vw,8rem)]">
        <Glow x={0} y={60} width="52rem" strength={0.6} />
        <SlidingWord word="Linger" y={14} />
        <div className="shell relative">
          <div className="max-w-2xl">
            <h2 className="title-lg">Reasons to stay longer</h2>
            <p className="mt-5 text-mist">
              Add the code to your booking request. We apply the offer when we confirm your stay.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {offers.map((offer) => (
              <li key={offer.code} className="card card-lit group reveal flex flex-col">
                <Photo
                  photo={offer.photo}
                  tone={offer.photo === "lobbyCorner" ? "mono" : "room"}
                  sizes="(min-width: 64rem) 26rem, 92vw"
                  decorative
                  className="photo-zoom aspect-[16/9] rounded-t-[calc(var(--radius-card)-1px)]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl">{offer.name}</h3>
                    <SampleTag show={offer.sample} className="mt-1.5 shrink-0" />
                  </div>
                  <p className="mt-1 text-red-soft">{offer.terms}</p>
                  <p className="mt-3 mb-6 text-mist">{offer.description}</p>
                  <Link
                    href={`/booking${bookingQuery({ promo: offer.code })}`}
                    className="btn btn-dark btn-sm mt-auto w-full"
                  >
                    Book with code {offer.code}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative">
        <Glow x={96} y={40} width="56rem" strength={0.65} />
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="title-lg">A look around</h2>
            <Link href="/gallery" className="btn btn-dark">
              Open the gallery <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:gap-5 lg:h-[27rem] lg:grid-cols-12">
            {strip.map(({ photo, className }) => (
              <Link
                key={photo}
                href="/gallery"
                aria-label={`Open the gallery: ${photos[photo].alt}`}
                className={`group block ${className}`}
              >
                <Photo
                  photo={photo}
                  sizes="(min-width: 64rem) 40vw, 92vw"
                  decorative
                  className="photo-zoom h-full rounded-card"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y relative">
        <div className="shell relative">
          <div className="card relative isolate overflow-hidden">
            <Photo
              photo="lagosBridge"
              sizes="(min-width: 80rem) 76rem, 92vw"
              tone="deep"
              className="absolute! inset-0 -z-10"
              position="50% 62%"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/80 to-night/10" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_100%_0%,rgb(154_35_32/0.5),transparent)]" />
            <div className="max-w-xl px-7 py-16 md:px-14 md:py-24">
              <h2 className="title-lg">In Gbagada, close to all of it</h2>
              <p className="mt-6 flex gap-3 text-lg text-[#dcd9df]">
                <MapPin className="mt-1 size-5 shrink-0 text-red-lit" />
                {fullAddress}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={mapUrl} className="btn btn-red">
                  Get directions
                </a>
                <Link href="/contact" className="btn btn-dark">
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
