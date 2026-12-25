/**
 * SAMPLE CONTENT. Replace names and prices with the real ones, then set
 * `sample: false`.
 *
 * `per` controls the maths:
 *  - "guest-night": price x guests x nights
 *  - "room": price x rooms
 *  - "stay": price once
 */
export type Extra = {
  id: string;
  name: string;
  description: string;
  price: number;
  per: "guest-night" | "room" | "stay";
  icon: "coffee" | "car" | "clock" | "sparkles";
  sample: boolean;
};

export const extras: Extra[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    description: "Served at De Vibe Restaurant each morning.",
    price: 8000,
    per: "guest-night",
    icon: "coffee",
    sample: true,
  },
  {
    id: "airport-pickup",
    name: "Airport pickup",
    description: "A driver meets you at Murtala Muhammed Airport.",
    price: 35000,
    per: "stay",
    icon: "car",
    sample: true,
  },
  {
    id: "late-checkout",
    name: "Late check-out",
    description: "Keep your room for a few extra hours on the last day.",
    price: 20000,
    per: "room",
    icon: "clock",
    sample: true,
  },
  {
    id: "room-setup",
    name: "Celebration setup",
    description: "Flowers and decoration in the room before you arrive.",
    price: 45000,
    per: "stay",
    icon: "sparkles",
    sample: true,
  },
];

export const extraPriceLabel: Record<Extra["per"], string> = {
  "guest-night": "per guest, per night",
  room: "per room",
  stay: "per stay",
};
