import type { Metadata } from "next";
import Link from "next/link";
import { SlidingWord } from "@/components/motion/SlidingWord";
import { Glow } from "@/components/ui/Glow";
import { Photo } from "@/components/ui/Photo";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Lagos is full of life. De Vibe Signature was built to match its pulse: high design, genuine warmth and efficient service.",
  alternates: { canonical: "/about" },
};

const chapters = [
  {
    title: "The spark",
    lead: "Lagos is full of life, but was missing a space that truly matched its pulse.",
    text: "Finding a venue meant choosing between overpaying for uninspired spaces and compromising on style, atmosphere and service. Basic hospitality was bogged down by endless waiting and detached service. We knew Lagos deserved a space where high design, genuine warmth and efficiency effortlessly meet.",
  },
  {
    title: "Our mission",
    lead: "An accessible hospitality destination, made for Lagos.",
    text: "To build a premier destination where aesthetic sophistication, seamless efficiency and welcoming luxury come together under one roof.",
  },
  {
    title: "Our guest",
    lead: "You are the vibrant core of our community.",
    text: "The modern trendsetter, the hard worker and the everyday lifestyle enthusiast. You want spaces that reflect your taste, celebrate your energy and elevate your social life, without the inflated price tag. Here you are never just a customer.",
  },
  {
    title: "Our promise",
    lead: "Style without delay. Distinction without excess.",
    text: "We bridge the gap between aspirational luxury and everyday living through swift, intentional service and curated spaces. Whether you are unwinding, dining or staying overnight, our commitment is simple: quick, seamless and exceptional.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[78svh] items-end">
        <div className="hero-fade absolute inset-0 -z-10 overflow-hidden">
          <Photo photo="lagosBridge" sizes="100vw" eager tone="deep" position="50% 58%" className="hero-scroll h-full" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_78%_20%,rgb(190_30_28),transparent)] mix-blend-color" />
          <div className="absolute inset-0 bg-linear-to-t from-night via-night/35 to-night/70" />
        </div>
        <div className="shell pt-40 pb-16 md:pb-20">
          <h1 className="title-xl">
            Made for <span className="signed">Lagos</span>
          </h1>
          <p className="mt-8 max-w-[36rem] text-lg text-[#dcd9df] md:text-xl">
            High design, genuine warmth and efficient service, brought together under one roof.
          </p>
        </div>
      </section>

      <section className="section-y relative">
        <Glow x={0} y={24} width="58rem" strength={0.6} />
        <Glow x={100} y={78} width="58rem" strength={0.6} />
        <div className="shell relative grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <div className="hidden lg:block">
            <Photo
              photo="doorRed"
              sizes="36vw"
              className="doorway sticky! top-28 aspect-[4/5] shadow-[0_0_8rem_-1rem_rgb(214_39_39/0.5)]"
            />
          </div>
          <div className="space-y-20 md:space-y-28">
            {chapters.map(({ title, lead, text }) => (
              <article key={title} className="reveal">
                <h2 className="font-sans text-lg font-semibold text-red-soft">{title}</h2>
                <p className="title-md mt-3 max-w-[30ch] font-display leading-tight md:text-[2.5rem]">{lead}</p>
                <p className="mt-5 max-w-[40rem] text-lg text-mist">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-[clamp(5rem,10vw,9rem)]">
        <Glow x={50} y={40} width="80rem" height="40rem" strength={0.7} />
        <SlidingWord word="Everyone" y={38} />
        <div className="shell relative text-center">
          <h2 className="title-lg mx-auto max-w-[26ch]">Elevated experiences belong to everyone</h2>
          <p className="mx-auto mt-6 max-w-[38rem] text-lg text-[#dcd9df]">
            De Vibe is more than aesthetics and good energy. It is a movement toward accessibility, fairness and modern
            indulgence.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/booking" className="btn btn-red">
              Book a stay
            </Link>
            <Link href="/contact" className="btn btn-dark">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
