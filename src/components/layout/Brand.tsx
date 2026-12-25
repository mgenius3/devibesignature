import Image from "next/image";
import Link from "next/link";
import { site, venues } from "@/content/site";

/** The crest: the door mark above the name. "compact" is for the header once the page is scrolled. */
export function Brand({ onNavigate, compact = false }: { onNavigate?: () => void; compact?: boolean }) {
  const { logo, logoWidth, logoHeight } = venues.hotel;
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${site.name}, home`}
      className={`flex w-fit origin-center flex-col items-center gap-1.5 transition-transform duration-500 ease-out-soft ${
        compact ? "scale-[0.82]" : ""
      }`}
    >
      <Image src={logo} alt="" width={logoWidth} height={logoHeight} sizes="48px" className="h-auto w-9 lg:w-12" />
      <span className="font-display text-[1.1875rem] leading-none whitespace-nowrap lg:text-[1.5rem]">
        De Vibe <span className="signed [-webkit-text-stroke:0.35px]">Signature</span>
      </span>
    </Link>
  );
}
