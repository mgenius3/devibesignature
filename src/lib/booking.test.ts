import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getRoom, rooms } from "@/content/rooms";
import {
  addDays,
  bookingQuery,
  bookingRequestSchema,
  clampParty,
  datesProblem,
  isIsoDate,
  isoToLocalDate,
  localDateToIso,
  nightsBetween,
  quoteStay,
  readBookingUrl,
  requestAsText,
  roomFits,
  todayInLagos,
  type BookingRequestInput,
} from "./booking";

const today = "2027-01-10";
const url = (query: string) => readBookingUrl(new URLSearchParams(query), today);

describe("dates", () => {
  it("counts nights across month, year and leap-day boundaries", () => {
    expect(nightsBetween("2027-01-30", "2027-02-02")).toBe(3);
    expect(nightsBetween("2026-12-30", "2027-01-02")).toBe(3);
    expect(nightsBetween("2028-02-28", "2028-03-01")).toBe(2);
    expect(nightsBetween("2027-02-28", "2027-03-01")).toBe(1);
  });
  it("rejects impossible dates", () => {
    expect(isIsoDate("2027-02-30")).toBe(false);
    expect(isIsoDate("2027-13-01")).toBe(false);
    expect(isIsoDate("2027-2-3")).toBe(false);
    expect(isIsoDate("2028-02-29")).toBe(true);
  });
  it("uses the Lagos day, which is ahead of UTC late in the evening", () => {
    expect(todayInLagos(new Date("2027-01-10T23:30:00Z"))).toBe("2027-01-11");
    expect(todayInLagos(new Date("2027-01-10T22:30:00Z"))).toBe("2027-01-10");
  });
  it("round-trips calendar dates without shifting the day", () => {
    for (const iso of ["2027-01-01", "2027-03-28", "2027-10-31", "2028-02-29"]) {
      expect(localDateToIso(isoToLocalDate(iso))).toBe(iso);
    }
  });
  it("explains what is wrong with a stay", () => {
    expect(datesProblem("2027-01-10", "2027-01-11", today)).toBeNull();
    expect(datesProblem("2027-01-09", "2027-01-11", today)).toMatch(/past/);
    expect(datesProblem("2027-01-12", "2027-01-12", today)).toMatch(/after/);
    expect(datesProblem("2027-01-14", "2027-01-12", today)).toMatch(/after/);
    expect(datesProblem("2027-01-10", addDays("2027-01-10", 30), today)).toBeNull();
    expect(datesProblem("2027-01-10", addDays("2027-01-10", 31), today)).toMatch(/30 nights/);
    expect(datesProblem("2028-06-01", "2028-06-02", today)).toMatch(/one year/);
    expect(datesProblem("", "", today)).toMatch(/Choose/);
  });
});

describe("group size", () => {
  it("keeps at least one adult per room and stays within limits", () => {
    expect(clampParty({ adults: 1, children: 0, rooms: 4 })).toEqual({ adults: 1, children: 0, rooms: 1 });
    expect(clampParty({ adults: 0, children: -2, rooms: 0 })).toEqual({ adults: 1, children: 0, rooms: 1 });
    expect(clampParty({ adults: 999, children: 999, rooms: 999 })).toEqual({ adults: 15, children: 10, rooms: 5 });
    expect(clampParty({ adults: NaN, children: NaN, rooms: NaN })).toEqual({ adults: 1, children: 0, rooms: 1 });
  });
  it("checks adults and total guests separately", () => {
    const room = { maxGuests: 3, maxAdults: 2 };
    expect(roomFits(room, { adults: 2, children: 1, rooms: 1 })).toBe(true);
    expect(roomFits(room, { adults: 3, children: 0, rooms: 1 })).toBe(false);
    expect(roomFits(room, { adults: 2, children: 2, rooms: 1 })).toBe(false);
    expect(roomFits(room, { adults: 4, children: 2, rooms: 2 })).toBe(true);
  });
});

describe("prices", () => {
  const room = getRoom("deluxe-king")!;
  const stay = { checkIn: "2027-01-30", checkOut: "2027-02-02", adults: 2, children: 1, rooms: 2 };
  it("multiplies rate by nights and rooms, and each extra by its own rule", () => {
    const quote = quoteStay(room, stay, ["breakfast", "airport-pickup", "late-checkout"]);
    expect(quote.nights).toBe(3);
    expect(quote.lines.map((line) => [line.id, line.amount])).toEqual([
      ["room", 120000 * 3 * 2],
      ["breakfast", 8000 * 3 * 3],
      ["airport-pickup", 35000],
      ["late-checkout", 20000 * 2],
    ]);
    expect(quote.total).toBe(720000 + 72000 + 35000 + 40000);
  });
  it("ignores extras that do not exist", () => {
    expect(quoteStay(room, stay, ["free-money"]).total).toBe(720000);
  });
});

describe("URL state", () => {
  it("round-trips a full booking", () => {
    const dates = { checkIn: "2027-01-12", checkOut: "2027-01-15" };
    const party = { adults: 2, children: 1, rooms: 1 };
    const query = bookingQuery({ dates, party, room: "deluxe-king", extras: ["breakfast"], promo: "WEEKEND" });
    const state = url(query);
    expect(state).toMatchObject({ dates, party, extras: ["breakfast"], promo: "WEEKEND" });
    expect(state.room?.slug).toBe("deluxe-king");
  });
  it("drops tampered values instead of trusting them", () => {
    const state = url(
      "checkIn=2020-01-01&checkOut=2020-01-05&adults=-5&children=1e9&rooms=99&room=../admin&extras=hack,breakfast,breakfast&promo=<script>",
    );
    expect(state.dates).toBeNull();
    expect(state.party).toEqual({ adults: 2, children: 0, rooms: 2 });
    expect(state.room).toBeNull();
    expect(state.extras).toEqual(["breakfast"]);
    expect(state.promo).toBe("SCRIPT");
  });
  it("uses defaults for an empty URL", () => {
    expect(url("")).toEqual({ dates: null, party: { adults: 2, children: 0, rooms: 1 }, room: null, extras: [], promo: "" });
  });
});

describe("booking request", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-10T12:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  const valid: BookingRequestInput = {
    checkIn: "2027-01-12",
    checkOut: "2027-01-14",
    adults: 2,
    children: 0,
    rooms: 1,
    room: "classic-room",
    extras: ["breakfast"],
    promo: "",
    guest: { name: "Ada Obi", phone: "+234 803 123 4567", email: "ada@example.com" },
  };
  const issues = (input: unknown) =>
    bookingRequestSchema.safeParse(input).error?.issues.map((issue) => issue.path.join(".")) ?? [];

  it("accepts a valid request and writes it out in full", () => {
    const request = bookingRequestSchema.parse(valid);
    const text = requestAsText("DV-TEST01", request);
    expect(text).toContain("DV-TEST01");
    expect(text).toContain("Estimated total: ₦202,000");
    expect(text).toContain("ada@example.com");
    expect(text).not.toContain("undefined");
  });
  it("rejects past dates, oversized groups, unknown rooms and too many rooms", () => {
    expect(issues({ ...valid, checkIn: "2027-01-01" })).toContain("checkIn");
    expect(issues({ ...valid, adults: 5 })).toContain("room");
    expect(issues({ ...valid, room: "penthouse" })).toContain("room");
    expect(issues({ ...valid, rooms: 3 })).toContain("rooms");
    expect(issues({ ...valid, adults: "2" })).toContain("adults");
  });
  it("rejects bad contact details and header injection", () => {
    expect(issues({ ...valid, guest: { ...valid.guest, email: "nope" } })).toContain("guest.email");
    expect(issues({ ...valid, guest: { ...valid.guest, phone: "call me" } })).toContain("guest.phone");
    expect(issues({ ...valid, guest: { ...valid.guest, name: "A" } })).toContain("guest.name");
    expect(issues({ ...valid, guest: { ...valid.guest, name: "Ada\nBcc: x@y.z" } })).toContain("guest.name");
  });
});

describe("content", () => {
  it("has unique room slugs and sensible capacities", () => {
    expect(new Set(rooms.map((room) => room.slug)).size).toBe(rooms.length);
    for (const room of rooms) expect(room.maxAdults).toBeLessThanOrEqual(room.maxGuests);
    expect(rooms.filter((room) => room.featured)).toHaveLength(1);
  });
});
