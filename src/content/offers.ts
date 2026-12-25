import type { PhotoKey } from "./photos";

/**
 * SAMPLE CONTENT. The code is passed along with the booking request, and the
 * hotel applies the offer when it confirms. The site does not discount totals.
 */
export type Offer = {
  code: string;
  name: string;
  terms: string;
  description: string;
  photo: PhotoKey;
  sample: boolean;
};

export const offers: Offer[] = [
  {
    code: "WEEKEND",
    name: "Weekend at De Vibe",
    terms: "Friday to Sunday",
    description: "Two nights, breakfast on both mornings and a later check-out on Sunday.",
    photo: "bedRed",
    sample: true,
  },
  {
    code: "LONGSTAY",
    name: "Stay a while",
    terms: "5 nights or more",
    description: "A better nightly rate when you settle in for the working week or longer.",
    photo: "lobbyCorner",
    sample: true,
  },
  {
    code: "DINEANDSTAY",
    name: "Dine and stay",
    terms: "Any night",
    description: "Dinner for two at De Vibe Restaurant, then a quiet room to come back to.",
    photo: "diningRoom",
    sample: true,
  },
];
