/**
 * Business details used across the whole site. Edit here only.
 *
 * Leave a value as "" when you do not have it yet. The site hides anything
 * that is empty instead of showing a made-up value.
 */
export const site = {
  name: "De Vibe Signature",
  url: "https://www.devibesignature.com",
  tagline: "Style without delay. Distinction without excess.",
  description:
    "A calm, premium stay in Gbagada, Lagos, with De Vibe Restaurant and Vibing Lagos Lounge under the same roof.",

  address: {
    street: "35 Diya Street",
    area: "Gbagada",
    city: "Lagos",
    country: "Nigeria",
  },

  /** Shown on the site and used for calls, e.g. "+234 800 000 0000". */
  phone: "",
  /** Digits only with country code, e.g. "2348000000000". Turns on WhatsApp. */
  whatsapp: "",
  /** Public email shown on the contact page. */
  email: "",
  /** e.g. "2:00 pm" and "12:00 noon". */
  checkInTime: "",
  checkOutTime: "",
};

export const fullAddress = `${site.address.street}, ${site.address.area}, ${site.address.city}, ${site.address.country}`;

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export type VenueKey = "hotel" | "restaurant" | "lounge";

export type Venue = {
  name: string;
  verb: string;
  action: string;
  handle: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  summary: string;
};

export const venues: Record<VenueKey, Venue> = {
  hotel: {
    name: "De Vibe Signature Hotel",
    verb: "Stay",
    action: "Book a stay",
    handle: "de_vibe_signature",
    logo: "/brand/hotel-mark-white.png",
    logoWidth: 900,
    logoHeight: 783,
    summary: "Understated luxury and calm, for nights when you want to properly rest.",
  },
  restaurant: {
    name: "De Vibe Restaurant",
    verb: "Dine",
    action: "Book a table",
    handle: "de_vibe_restaurant",
    logo: "/brand/restaurant-mark-white.png",
    logoWidth: 900,
    logoHeight: 816,
    summary: "Warm hospitality and food made with care. Sit back and savour it.",
  },
  lounge: {
    name: "Vibing Lagos Lounge",
    verb: "Unwind",
    action: "Plan a night out",
    handle: "vibing_lagos",
    logo: "/brand/lounge-mark-white.png",
    logoWidth: 900,
    logoHeight: 797,
    summary: "Mood lighting, rhythm and a high-energy night with a polished edge.",
  },
};

export const instagramUrl = (handle: string) => `https://www.instagram.com/${handle}/`;
export const instagramMessageUrl = (handle: string) => `https://ig.me/m/${handle}`;

export const mainNav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/lounge", label: "Lounge" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
] as const;
