import type { MetadataRoute } from "next";
import { rooms } from "@/content/rooms";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/rooms", "/restaurant", "/lounge", "/gallery", "/about", "/contact", "/booking", "/credits"];
  return [...pages, ...rooms.map((room) => `/rooms/${room.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
