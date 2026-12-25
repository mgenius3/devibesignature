import { z } from "zod";
import { extras as allExtras, type Extra } from "@/content/extras";
import { getRoom, type Room } from "@/content/rooms";

/** Shared by the browser and the server action, so both agree on every rule. */

export const LIMITS = {
  maxNights: 30,
  maxAdvanceDays: 365,
  maxRooms: 5,
  maxAdults: 15,
  maxChildren: 10,
} as const;

const DAY_MS = 86_400_000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/* ---------- dates: plain "YYYY-MM-DD" strings, so time zones cannot shift them ---------- */

const toUtc = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

export function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return false;
  return new Date(toUtc(value)).toISOString().slice(0, 10) === value;
}

/** Today's date in Lagos, wherever the visitor is. */
export function todayInLagos(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export const addDays = (iso: string, days: number) =>
  new Date(toUtc(iso) + days * DAY_MS).toISOString().slice(0, 10);

export const nightsBetween = (checkIn: string, checkOut: string) =>
  Math.round((toUtc(checkOut) - toUtc(checkIn)) / DAY_MS);

/** Calendar widgets use local Date objects. These two convert without shifting the day. */
export const isoToLocalDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const localDateToIso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const formatDate = (iso: string, style: "short" | "long" = "short") =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: style === "long" ? "long" : "short",
    ...(style === "long" ? { year: "numeric" } : {}),
  }).format(new Date(toUtc(iso)));

/* ---------- stay ---------- */

export type Party = { adults: number; children: number; rooms: number };
export type Dates = { checkIn: string; checkOut: string };
export type Stay = Dates & Party;

export const DEFAULT_PARTY: Party = { adults: 2, children: 0, rooms: 1 };

export function datesProblem(checkIn: string, checkOut: string, today: string): string | null {
  if (!isIsoDate(checkIn) || !isIsoDate(checkOut)) return "Choose your check-in and check-out dates.";
  if (checkIn < today) return "Check-in cannot be in the past.";
  if (checkIn > addDays(today, LIMITS.maxAdvanceDays)) return "You can book up to one year ahead.";
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return "Check-out must be after check-in.";
  if (nights > LIMITS.maxNights) return `For more than ${LIMITS.maxNights} nights, please contact us directly.`;
  return null;
}

/** Keeps a group within limits. There is always at least one adult per room. */
export function clampParty(party: Party): Party {
  const int = (n: number, min: number, max: number) =>
    Math.min(max, Math.max(min, Number.isFinite(n) ? Math.trunc(n) : min));
  const adults = int(party.adults, 1, LIMITS.maxAdults);
  return {
    adults,
    children: int(party.children, 0, LIMITS.maxChildren),
    rooms: int(party.rooms, 1, Math.min(LIMITS.maxRooms, adults)),
  };
}

export const guestCount = (party: Party) => party.adults + party.children;

export const roomFits = (room: Pick<Room, "maxGuests" | "maxAdults">, party: Party) =>
  party.adults <= room.maxAdults * party.rooms && guestCount(party) <= room.maxGuests * party.rooms;

/* ---------- URL state: never contains personal details ---------- */

export type BookingUrlState = {
  dates: Dates | null;
  party: Party;
  room: Room | null;
  extras: string[];
  promo: string;
};

export const cleanPromo = (value: string) =>
  value.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 20);

const knownExtras = (ids: string[]) =>
  allExtras.filter((extra) => ids.includes(extra.id)).map((extra) => extra.id);

type ParamReader = { get(name: string): string | null };

/** Reads the URL defensively. Anything invalid is dropped, never trusted. */
export function readBookingUrl(params: ParamReader, today: string): BookingUrlState {
  const checkIn = params.get("checkIn") ?? "";
  const checkOut = params.get("checkOut") ?? "";
  const number = (name: string, fallback: number) => {
    const raw = params.get(name);
    return raw !== null && /^\d{1,3}$/.test(raw) ? Number(raw) : fallback;
  };
  return {
    dates: datesProblem(checkIn, checkOut, today) ? null : { checkIn, checkOut },
    party: clampParty({
      adults: number("adults", DEFAULT_PARTY.adults),
      children: number("children", DEFAULT_PARTY.children),
      rooms: number("rooms", DEFAULT_PARTY.rooms),
    }),
    room: getRoom(params.get("room")) ?? null,
    extras: knownExtras((params.get("extras") ?? "").split(",")),
    promo: cleanPromo(params.get("promo") ?? ""),
  };
}

export function bookingQuery(state: {
  dates?: Dates | null;
  party?: Party;
  room?: string | null;
  extras?: string[];
  promo?: string;
  step?: string;
}): string {
  const params = new URLSearchParams();
  if (state.dates) {
    params.set("checkIn", state.dates.checkIn);
    params.set("checkOut", state.dates.checkOut);
  }
  if (state.party) {
    params.set("adults", String(state.party.adults));
    if (state.party.children) params.set("children", String(state.party.children));
    params.set("rooms", String(state.party.rooms));
  }
  if (state.room) params.set("room", state.room);
  if (state.extras?.length) params.set("extras", state.extras.join(","));
  if (state.promo) params.set("promo", state.promo);
  if (state.step) params.set("step", state.step);
  const query = params.toString();
  return query ? `?${query}` : "";
}

/* ---------- money ---------- */

export const formatNaira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const describeParty = (party: Party) =>
  [
    plural(party.adults, "adult"),
    party.children ? plural(party.children, "child", "children") : null,
    plural(party.rooms, "room"),
  ]
    .filter(Boolean)
    .join(", ");

export const extraAmount = (extra: Pick<Extra, "price" | "per">, stay: Stay) => {
  if (extra.per === "guest-night") return extra.price * guestCount(stay) * nightsBetween(stay.checkIn, stay.checkOut);
  if (extra.per === "room") return extra.price * stay.rooms;
  return extra.price;
};

export type Quote = {
  nights: number;
  lines: { id: string; label: string; detail: string; amount: number }[];
  total: number;
};

export function quoteStay(room: Room, stay: Stay, extraIds: string[]): Quote {
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const lines = [
    {
      id: "room",
      label: room.name,
      detail: `${formatNaira(room.pricePerNight)} × ${plural(nights, "night")}${stay.rooms > 1 ? ` × ${plural(stay.rooms, "room")}` : ""}`,
      amount: room.pricePerNight * nights * stay.rooms,
    },
    ...allExtras
      .filter((extra) => extraIds.includes(extra.id))
      .map((extra) => ({
        id: extra.id,
        label: extra.name,
        detail:
          extra.per === "guest-night"
            ? `${formatNaira(extra.price)} × ${plural(guestCount(stay), "guest")} × ${plural(nights, "night")}`
            : extra.per === "room" && stay.rooms > 1
              ? `${formatNaira(extra.price)} × ${plural(stay.rooms, "room")}`
              : "",
        amount: extraAmount(extra, stay),
      })),
  ];
  return { nights, lines, total: lines.reduce((sum, line) => sum + line.amount, 0) };
}

/* ---------- guest details and the request itself ---------- */

const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .regex(/^[^\p{Cc}]*$/u, "Remove line breaks or unusual characters.");

export const guestSchema = z.object({
  name: singleLine(100).min(2, "Enter your full name."),
  phone: singleLine(30).regex(
    /^\+?[\d\s().-]{7,}$/,
    "Enter a phone number we can reach you on, such as 0803 123 4567.",
  ),
  email: singleLine(254).pipe(z.email("Enter a valid email address, such as name@example.com.")),
  arrival: singleLine(40).optional().default(""),
  notes: z.string().trim().max(1000, "Keep this under 1,000 characters.").optional().default(""),
});

export type GuestInput = z.input<typeof guestSchema>;
export type Guest = z.output<typeof guestSchema>;

export const bookingRequestSchema = z
  .object({
    checkIn: z.string(),
    checkOut: z.string(),
    adults: z.number().int().min(1).max(LIMITS.maxAdults),
    children: z.number().int().min(0).max(LIMITS.maxChildren),
    rooms: z.number().int().min(1).max(LIMITS.maxRooms),
    room: z.string(),
    extras: z.array(z.string()).max(20).transform(knownExtras),
    promo: z.string().transform(cleanPromo),
    guest: guestSchema,
  })
  .superRefine((value, ctx) => {
    const dateIssue = datesProblem(value.checkIn, value.checkOut, todayInLagos());
    if (dateIssue) ctx.addIssue({ code: "custom", path: ["checkIn"], message: dateIssue });
    if (value.rooms > value.adults) {
      ctx.addIssue({ code: "custom", path: ["rooms"], message: "Each room needs at least one adult." });
    }
    const room = getRoom(value.room);
    if (!room) ctx.addIssue({ code: "custom", path: ["room"], message: "Choose a room." });
    else if (!roomFits(room, value)) {
      ctx.addIssue({ code: "custom", path: ["room"], message: `${room.name} is too small for this group.` });
    }
  });

export type BookingRequestInput = z.input<typeof bookingRequestSchema>;
export type BookingRequest = z.output<typeof bookingRequestSchema>;

/** Plain-text version used for email, WhatsApp and "Copy my request". */
export function requestAsText(reference: string, request: BookingRequest): string {
  const room = getRoom(request.room);
  if (!room) throw new Error(`Unknown room: ${request.room}`);
  const quote = quoteStay(room, request, request.extras);
  const { guest } = request;
  return [
    `Booking request ${reference}`,
    "",
    `Check-in: ${formatDate(request.checkIn, "long")}`,
    `Check-out: ${formatDate(request.checkOut, "long")} (${plural(quote.nights, "night")})`,
    `Guests: ${describeParty(request)}`,
    "",
    ...quote.lines.map((line) => `${line.label}: ${formatNaira(line.amount)}`),
    `Estimated total: ${formatNaira(quote.total)}`,
    ...(request.promo ? [`Offer code: ${request.promo}`] : []),
    "",
    `Name: ${guest.name}`,
    `Phone: ${guest.phone}`,
    `Email: ${guest.email}`,
    ...(guest.arrival ? [`Arriving: ${guest.arrival}`] : []),
    ...(guest.notes ? [`Notes: ${guest.notes}`] : []),
  ].join("\n");
}
