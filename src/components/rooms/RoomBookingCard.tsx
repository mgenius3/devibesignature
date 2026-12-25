"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DateRangeField } from "@/components/booking/DateRangeField";
import { GuestField } from "@/components/booking/GuestField";
import type { Room } from "@/content/rooms";
import {
  bookingQuery,
  DEFAULT_PARTY,
  formatNaira,
  plural,
  quoteStay,
  roomFits,
  type Dates,
  type Party,
} from "@/lib/booking";

export function RoomBookingCard({ room }: { room: Room }) {
  const router = useRouter();
  const [dates, setDates] = useState<Dates | null>(null);
  const [party, setParty] = useState<Party>(DEFAULT_PARTY);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const fits = roomFits(room, party);
  const quote = dates && fits ? quoteStay(room, { ...dates, ...party }, []) : null;

  return (
    <form
      aria-label={`Book ${room.name}`}
      onSubmit={(event) => {
        event.preventDefault();
        if (!dates) setCalendarOpen(true);
        else if (fits) router.push(`/booking${bookingQuery({ dates, party, room: room.slug, step: "extras" })}`);
      }}
      className="card p-5 md:p-6"
    >
      <p>
        <span className="text-3xl font-semibold tabular-nums">{formatNaira(room.pricePerNight)}</span>{" "}
        <span className="text-mist">a night, per room</span>
      </p>
      <div className="mt-5 rounded-control border border-line bg-night/40">
        <DateRangeField value={dates} onChange={setDates} open={calendarOpen} onOpenChange={setCalendarOpen} />
        <div className="border-t border-line">
          <GuestField value={party} onChange={setParty} />
        </div>
      </div>

      <div aria-live="polite">
        {!fits ? (
          <p className="mt-4 text-red-soft">
            Each {room.name} takes up to {plural(room.maxAdults, "adult")} and {plural(room.maxGuests, "guest")} in
            total. Add another room or choose a larger one.
          </p>
        ) : null}
        {quote ? (
          <p className="mt-4 flex items-baseline justify-between gap-4">
            <span className="text-mist">{quote.lines[0].detail}</span>
            <span className="text-lg font-semibold tabular-nums">{formatNaira(quote.total)}</span>
          </p>
        ) : null}
      </div>

      <button type="submit" disabled={!fits} className="btn btn-red mt-5 w-full">
        {dates ? "Continue booking" : "Choose dates"}
      </button>
      <p className="mt-3 text-center text-sm text-mist">You pay nothing now. We confirm your stay first.</p>
    </form>
  );
}
