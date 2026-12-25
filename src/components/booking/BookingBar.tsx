"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { bookingQuery, DEFAULT_PARTY, type Dates, type Party } from "@/lib/booking";
import { DateRangeField } from "./DateRangeField";
import { GuestField } from "./GuestField";

export function BookingBar() {
  const router = useRouter();
  const [dates, setDates] = useState<Dates | null>(null);
  const [party, setParty] = useState<Party>(DEFAULT_PARTY);
  const [calendarOpen, setCalendarOpen] = useState(false);

  return (
    <form
      aria-label="Check your stay"
      onSubmit={(event) => {
        event.preventDefault();
        if (!dates) setCalendarOpen(true);
        else router.push(`/booking${bookingQuery({ dates, party, step: "room" })}`);
      }}
      className="card grid gap-1 p-2.5 shadow-[0_2rem_5rem_-1rem_rgb(0_0_0/0.9)] md:grid-cols-[1.35fr_1fr_auto] md:items-center md:gap-2.5"
    >
      <DateRangeField value={dates} onChange={setDates} open={calendarOpen} onOpenChange={setCalendarOpen} />
      <div className="border-t border-line pt-1 md:border-t-0 md:border-l md:pt-0 md:pl-2.5">
        <GuestField value={party} onChange={setParty} side="top" />
      </div>
      <button type="submit" className="btn btn-red mt-1 md:mt-0 md:min-h-14 md:px-7">
        {dates ? "See rooms" : "Choose dates"}
      </button>
    </form>
  );
}
