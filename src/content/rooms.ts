import type { PhotoKey } from "./photos";

/**
 * SAMPLE CONTENT. Every room below is a placeholder.
 * Replace the details with the real ones, then set `sample: false` on that
 * room to remove its "Sample" tag.
 */
export type Room = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  /** Naira, per room, per night. */
  pricePerNight: number;
  maxGuests: number;
  maxAdults: number;
  sizeSqm: number;
  bed: string;
  features: string[];
  photos: [PhotoKey, ...PhotoKey[]];
  featured?: boolean;
  sample: boolean;
};

export const rooms: Room[] = [
  {
    slug: "signature-suite",
    name: "Signature Suite",
    summary: "Our largest room, with a separate seating area and space to host.",
    description:
      "The suite gives you a bedroom and a seating area in one long, low-lit room. Come here for a celebration, a working week that needs a proper desk, or a weekend where you do not plan to leave.",
    pricePerNight: 280000,
    maxGuests: 4,
    maxAdults: 3,
    sizeSqm: 56,
    bed: "King bed and sofa bed",
    features: ["Seating area", "Walk-in shower", "Smart TV", "Fast Wi-Fi", "Air conditioning", "Coffee and tea", "Mini fridge", "Work desk"],
    photos: ["suiteNoir", "bathStone", "bedLamp", "lobbyGlow"],
    featured: true,
    sample: true,
  },
  {
    slug: "premier-king",
    name: "Premier King",
    summary: "Glass, soft fabrics and tall curtains that close out the city.",
    description:
      "A wide king bed faces tall curtains that shut out the light completely. There is room for a third guest and a corner to sit with a drink before dinner.",
    pricePerNight: 185000,
    maxGuests: 3,
    maxAdults: 2,
    sizeSqm: 38,
    bed: "King bed",
    features: ["Blackout curtains", "Walk-in shower", "Smart TV", "Fast Wi-Fi", "Air conditioning", "Coffee and tea"],
    photos: ["roomGrand", "bathStone", "bedReading"],
    sample: true,
  },
  {
    slug: "executive-room",
    name: "Executive Room",
    summary: "Dark stone, a long desk and quiet for people who travel to work.",
    description:
      "Built around the desk as much as the bed. Good light where you work, low light where you sleep, and enough sockets for both.",
    pricePerNight: 155000,
    maxGuests: 2,
    maxAdults: 2,
    sizeSqm: 34,
    bed: "King bed",
    features: ["Work desk", "Smart TV", "Fast Wi-Fi", "Air conditioning", "Coffee and tea", "Walk-in shower"],
    photos: ["roomOnyx", "bedReading", "bathStone"],
    sample: true,
  },
  {
    slug: "deluxe-king",
    name: "Deluxe King",
    summary: "A padded headboard, a bench at the foot of the bed, soft lamps.",
    description:
      "The room most guests will want for a weekend. A deep bed, a bench for your bags and lamps that dim low enough to fall asleep under.",
    pricePerNight: 120000,
    maxGuests: 3,
    maxAdults: 2,
    sizeSqm: 28,
    bed: "King bed",
    features: ["Smart TV", "Fast Wi-Fi", "Air conditioning", "Coffee and tea", "Rain shower"],
    photos: ["roomStone", "bedLamp", "bathStone"],
    sample: true,
  },
  {
    slug: "classic-room",
    name: "Classic Room",
    summary: "Everything you need for a good night, and nothing in the way.",
    description:
      "A compact, tidy room for one or two. The same bed linen and the same service as the suite, at the friendliest rate we have.",
    pricePerNight: 85000,
    maxGuests: 2,
    maxAdults: 2,
    sizeSqm: 22,
    bed: "Queen bed",
    features: ["Smart TV", "Fast Wi-Fi", "Air conditioning", "Rain shower"],
    photos: ["roomClassic", "bedReading", "bathStone"],
    sample: true,
  },
];

export const getRoom = (slug: string | undefined | null) => rooms.find((room) => room.slug === slug);
