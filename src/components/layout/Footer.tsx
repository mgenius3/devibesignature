import Link from "next/link";
import { Glow } from "@/components/ui/Glow";
import { InstagramIcon } from "@/components/ui/Icons";
import { fullAddress, instagramUrl, mainNav, mapUrl, site, venues } from "@/content/site";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="relative overflow-clip border-t border-line/60">
      <Glow x={50} y={108} width="90rem" height="34rem" strength={0.75} />
      <div className="shell relative py-16">
        <div className="flex flex-col items-center text-center">
          <Brand />
          <p className="mt-5 max-w-sm text-mist">{site.tagline}</p>
          <Link href="/booking" className="btn btn-red btn-sm mt-6">
            Book a stay
          </Link>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-3 sm:justify-items-center">
          <nav aria-label="Footer">
            <h2 className="font-sans text-base font-semibold">Explore</h2>
            <ul className="mt-3 text-mist">
              {mainNav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1.5 transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-base font-semibold">Find us</h2>
            <address className="mt-3 text-mist not-italic">
              <a href={mapUrl} className="inline-block py-1.5 transition-colors hover:text-white">
                {fullAddress}
              </a>
              {site.phone ? (
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="block py-1.5 hover:text-white">
                  {site.phone}
                </a>
              ) : null}
              {site.email ? (
                <a href={`mailto:${site.email}`} className="block py-1.5 hover:text-white">
                  {site.email}
                </a>
              ) : null}
            </address>
          </div>

          <div>
            <h2 className="font-sans text-base font-semibold">Follow</h2>
            <ul className="mt-3 text-mist">
              {Object.values(venues).map((venue) => (
                <li key={venue.handle}>
                  <a
                    href={instagramUrl(venue.handle)}
                    className="inline-flex items-center gap-2.5 py-1.5 transition-colors hover:text-white"
                  >
                    <InstagramIcon className="size-4 text-red-soft" />@{venue.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line/70 pt-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            {site.name}, {site.address.area}, {site.address.city}
          </p>
          <p>
            Photos are illustrative and do not show our venues.{" "}
            <Link href="/credits" className="inline-flex min-h-11 items-center underline decoration-red underline-offset-4 transition-colors hover:text-white">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
