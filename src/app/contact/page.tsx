import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Glow } from "@/components/ui/Glow";
import { InstagramIcon } from "@/components/ui/Icons";
import { PageIntro } from "@/components/ui/PageIntro";
import { Photo } from "@/components/ui/Photo";
import type { PhotoKey } from "@/content/photos";
import {
  fullAddress,
  instagramMessageUrl,
  instagramUrl,
  mapUrl,
  site,
  venues,
  type VenueKey,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a stay, a table or a night out at De Vibe Signature, 35 Diya Street, Gbagada, Lagos.",
  alternates: { canonical: "/contact" },
};

const cards: { key: VenueKey; photo: PhotoKey }[] = [
  { key: "hotel", photo: "roomStone" },
  { key: "restaurant", photo: "diningRoom" },
  { key: "lounge", photo: "loungeMartini" },
];

export default function ContactPage() {
  const times = [
    site.checkInTime && `Check-in from ${site.checkInTime}`,
    site.checkOutTime && `Check-out by ${site.checkOutTime}`,
  ].filter(Boolean);

  return (
    <>
      <PageIntro title="Plan your visit" redWord="visit">
        <p>Choose where you are headed. Book a room here, or send the restaurant and lounge a message on Instagram.</p>
      </PageIntro>

      <section className="relative">
        <Glow x={100} y={60} width="54rem" strength={0.5} />
        <ul className="shell relative grid gap-5 lg:grid-cols-3">
          {cards.map(({ key, photo }) => {
            const venue = venues[key];
            return (
              <li key={key} id={key} className="card card-lit flex scroll-mt-28 flex-col">
                <Photo
                  photo={photo}
                  sizes="(min-width: 64rem) 26rem, 92vw"
                  decorative
                  className="aspect-[16/9] rounded-t-[calc(var(--radius-card)-1px)]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4">
                    <Image
                      src={venue.logo}
                      alt=""
                      width={venue.logoWidth}
                      height={venue.logoHeight}
                      sizes="56px"
                      className="h-auto w-12"
                    />
                    <h2 className="text-2xl">{venue.name}</h2>
                  </div>
                  <p className="mt-4 mb-6 text-mist">{venue.summary}</p>
                  <div className="mt-auto grid gap-2.5">
                    {key === "hotel" ? (
                      <Link href="/booking" className="btn btn-red">
                        {venue.action}
                      </Link>
                    ) : null}
                    <a
                      href={instagramMessageUrl(venue.handle)}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn ${key === "hotel" ? "btn-dark" : "btn-red"}`}
                    >
                      {key === "hotel" ? "Send a message" : venue.action}
                    </a>
                    <a
                      href={instagramUrl(venue.handle)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 text-mist transition-colors hover:text-white"
                    >
                      <InstagramIcon className="size-4" /> @{venue.handle}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section-y relative">
        <Glow x={4} y={50} width="56rem" strength={0.6} />
        <div className="shell relative">
          <div className="card grid overflow-hidden lg:grid-cols-2">
            <div className="p-7 md:p-12">
              <h2 className="title-lg">Where we are</h2>
              <ul className="mt-8 space-y-5 text-lg">
                <li className="flex gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-red-lit" />
                  {fullAddress}
                </li>
                {site.phone ? (
                  <li className="flex gap-4">
                    <Phone className="mt-1 size-5 shrink-0 text-red-lit" />
                    <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="link">
                      {site.phone}
                    </a>
                  </li>
                ) : null}
                {site.whatsapp ? (
                  <li className="flex gap-4">
                    <MessageCircle className="mt-1 size-5 shrink-0 text-red-lit" />
                    <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} className="link">
                      Message us on WhatsApp
                    </a>
                  </li>
                ) : null}
                {site.email ? (
                  <li className="flex gap-4">
                    <Mail className="mt-1 size-5 shrink-0 text-red-lit" />
                    <a href={`mailto:${site.email}`} className="link">
                      {site.email}
                    </a>
                  </li>
                ) : null}
                {times.length ? (
                  <li className="flex gap-4">
                    <Clock className="mt-1 size-5 shrink-0 text-red-lit" />
                    {times.join(", ")}
                  </li>
                ) : null}
              </ul>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="btn btn-red mt-9">
                Open in Google Maps
              </a>
            </div>
            <Photo photo="lagosNight" sizes="(min-width: 64rem) 38rem, 92vw" className="min-h-72 lg:min-h-full" />
          </div>
        </div>
      </section>
    </>
  );
}
