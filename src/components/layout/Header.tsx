"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { InstagramIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { instagramUrl, mainNav, venues } from "@/content/site";
import { Brand } from "./Brand";

export function Header() {
  return <HeaderBar pathname={usePathname()} />;
}

/** Also rendered with no pathname while the current page is not known yet, so the menu is always in the HTML. */
export function HeaderBar({ pathname = "" }: { pathname?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled ? "border-line/70 bg-night/85 backdrop-blur-lg" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className={`shell grid grid-cols-[1fr_auto_1fr] items-center gap-2 transition-[height] duration-500 ease-out-soft lg:gap-8 ${
          scrolled ? "h-[4.75rem]" : "h-[5.5rem] lg:h-28"
        }`}
      >
        <div className="flex items-center">
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
            className="-ml-3 grid size-12 place-items-center rounded-control lg:hidden"
          >
            <Menu className="size-6" />
          </button>
          <NavLinks links={mainNav.slice(0, 3)} isCurrent={isCurrent} className="-ml-3.5" />
        </div>
        <Brand compact={scrolled} />
        <div className="flex items-center justify-end gap-3">
          <NavLinks links={mainNav.slice(3)} isCurrent={isCurrent} />
          {/* Hidden on very narrow phones, where it would push the logo off centre. The menu has it too. */}
          <Link href="/booking" className="btn btn-red btn-sm max-[360px]:hidden">
            <span>
              Book<span className="max-sm:hidden"> now</span>
            </span>
          </Link>
        </div>
      </nav>

      <Modal open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu" variant="full">
        <div className="relative flex min-h-full flex-col overflow-hidden">
          <div aria-hidden className="glow" style={{ left: "50%", top: "104%", width: "46rem", height: "42rem" }}>
            <span />
          </div>
          <div className="shell relative grid h-[5.5rem] shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="-ml-3 grid size-12 place-items-center rounded-control"
            >
              <X className="size-6" />
            </button>
            <Brand onNavigate={() => setMenuOpen(false)} />
          </div>
          <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col items-center justify-center py-6 text-center">
            <ul>
              {mainNav.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isCurrent(href) ? "page" : undefined}
                    className="block py-2.5 font-display text-4xl aria-[current=page]:text-red-lit"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/booking" onClick={() => setMenuOpen(false)} className="btn btn-red mt-8 w-full sm:w-fit">
              Book now
            </Link>
          </nav>
          <div className="shell relative flex justify-center gap-2 pb-8">
            {Object.values(venues).map((venue) => (
              <a
                key={venue.handle}
                href={instagramUrl(venue.handle)}
                aria-label={`${venue.name} on Instagram`}
                className="grid size-12 place-items-center rounded-control border border-line text-mist"
              >
                <InstagramIcon />
              </a>
            ))}
          </div>
        </div>
      </Modal>
    </header>
  );
}

function NavLinks({
  links,
  isCurrent,
  className = "",
}: {
  links: readonly { href: string; label: string }[];
  isCurrent: (href: string) => boolean;
  className?: string;
}) {
  return (
    <ul className={`hidden items-center lg:flex xl:gap-2 ${className}`}>
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={isCurrent(href) ? "page" : undefined}
            className="group relative block px-3.5 py-3 text-[0.9375rem] whitespace-nowrap text-mist transition-colors hover:text-white aria-[current=page]:text-white"
          >
            {label}
            <span
              aria-hidden
              className="absolute inset-x-3.5 bottom-2 h-px origin-left scale-x-0 bg-red-lit shadow-[0_0_10px_1px_rgb(214_39_39/0.8)] transition-transform duration-500 ease-out-soft group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
