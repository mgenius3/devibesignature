import { ArrowRight, BedDouble, CalendarHeart, Martini, UtensilsCrossed, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import type { PhotoKey } from "@/content/photos";

type Doorway = {
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
  photo: PhotoKey;
  position?: string;
};

const doorways: Doorway[] = [
  {
    href: "/rooms",
    icon: BedDouble,
    title: "Stay",
    text: "Quiet rooms made for a proper night’s rest.",
    photo: "roomStone",
    position: "53% 50%",
  },
  {
    href: "/restaurant",
    icon: UtensilsCrossed,
    title: "Dine",
    text: "Food made with care at De Vibe Restaurant.",
    photo: "plateLamb",
    position: "54% 50%",
  },
  {
    href: "/lounge",
    icon: Martini,
    title: "Unwind",
    text: "Drinks and music at Vibing Lagos Lounge.",
    photo: "loungeMartini",
    position: "72% 40%",
  },
  {
    href: "/contact",
    icon: CalendarHeart,
    title: "Host",
    text: "Planning something? Tell us and we will help.",
    photo: "diningRoom",
    position: "42% 60%",
  },
];

/** Four dark doors with red light in the seam. Each pair swings open onto its photo as it scrolls into view. */
export function Doorways() {
  return (
    <ul className="shell relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {doorways.map(({ href, icon: Icon, title, text, photo, position }, i) => (
        <li key={href} className="door group" style={{ "--i": i } as React.CSSProperties}>
          <div aria-hidden className="door-frame">
            <div className="door-room">
              <Photo
                photo={photo}
                sizes="(min-width: 64rem) 19rem, (min-width: 40rem) 46vw, 92vw"
                decorative
                position={position}
                className="photo-zoom h-[86%]"
              />
              <span className="door-leaf" />
              <span className="door-leaf" />
              <div className="door-shade" />
              <div className="door-light" />
            </div>
          </div>
          <div className="relative mt-auto w-full p-6">
            <span className="door-icon">
              <Icon className="size-6" strokeWidth={1.7} />
            </span>
            <h2 className="mt-4 flex items-center justify-between gap-3 text-[2rem]">
              <Link href={href} className="after:absolute after:inset-0">
                {title}
              </Link>
              <ArrowRight
                aria-hidden
                className="size-5 text-red-soft transition-transform duration-500 ease-out-soft group-focus-within:translate-x-1.5 group-hover:translate-x-1.5"
              />
            </h2>
            <p className="mt-1.5 text-[#dcd9df]">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
