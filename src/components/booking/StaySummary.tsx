"use client";

import { useState } from "react";
import type { Room } from "@/content/rooms";
import {
  describeParty,
  formatDate,
  formatNaira,
  nightsBetween,
  plural,
  type Dates,
  type Party,
  type Quote,
} from "@/lib/booking";
import { DateRangeField } from "./DateRangeField";
import { GuestField } from "./GuestField";

export function StaySummary({
  dates,
  party,
  room,
  quote,
  promo,
  locked,
  onDates,
  onParty,
  onChangeRoom,
}: {
  dates: Dates;
  party: Party;
  room: Room | null;
  quote: Quote | null;
  promo: string;
  /** After sending, the stay can be read but not changed. */
  locked: boolean;
  onDates: (dates: Dates) => void;
  onParty: (party: Party) => void;
  onChangeRoom: () => void;
}) {
  const [calendarOpen, setCalendarOpen] = useState(false);

  return (
    <aside aria-label="Your stay" className="card p-5 lg:sticky lg:top-28">
      <h2 className="px-1 text-2xl">Your stay</h2>
      {locked ? (
        <div className="mt-3 px-1 text-mist">
          <p>
            {formatDate(dates.checkIn)} to {formatDate(dates.checkOut)},{" "}
            {plural(nightsBetween(dates.checkIn, dates.checkOut), "night")}
          </p>
          <p>{describeParty(party)}</p>
        </div>
      ) : (
        <div className="mt-4 rounded-control border border-line bg-night/40">
          <DateRangeField value={dates} onChange={onDates} open={calendarOpen} onOpenChange={setCalendarOpen} />
          <div className="border-t border-line">
            <GuestField value={party} onChange={onParty} />
          </div>
        </div>
      )}

      {quote && room ? (
        <div className="mt-5 px-1">
          <ul className="space-y-3">
            {quote.lines.map((line) => (
              <li key={line.id} className="flex justify-between gap-4">
                <span>
                  {line.label}
                  {line.detail ? <span className="block text-sm text-mist">{line.detail}</span> : null}
                </span>
                <span className="tabular-nums">{formatNaira(line.amount)}</span>
              </li>
            ))}
          </ul>
          {!locked ? (
            <button type="button" onClick={onChangeRoom} className="link mt-3 inline-flex min-h-11 items-center text-sm">
              Change room
            </button>
          ) : null}
          <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <span className="font-semibold">Estimated total</span>
            <span aria-live="polite" className="text-2xl font-semibold tabular-nums">
              {formatNaira(quote.total)}
            </span>
          </div>
          {promo ? <p className="mt-2 text-sm text-red-soft">Offer code {promo} is applied when we confirm.</p> : null}
          <p className="mt-2 text-sm text-mist">We confirm the final price with you. You pay nothing now.</p>
        </div>
      ) : (
        <p className="mt-5 px-1 text-mist">Choose a room to see your total.</p>
      )}
    </aside>
  );
}
