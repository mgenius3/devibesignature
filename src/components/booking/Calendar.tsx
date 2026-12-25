"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import {
  addDays,
  formatDate,
  isoToLocalDate,
  LIMITS,
  localDateToIso,
  nightsBetween,
  plural,
  todayInLagos,
  type Dates,
} from "@/lib/booking";
import { useMediaQuery } from "@/lib/useMediaQuery";

const classNames = {
  root: "cal",
  months: "cal-months",
  month: "",
  nav: "cal-nav",
  month_caption: "cal-caption",
  month_grid: "cal-grid",
  weekday: "cal-weekday",
  day: "cal-day",
  today: "cal-today",
  disabled: "cal-disabled",
  outside: "invisible",
  hidden: "invisible",
  range_start: "cal-start",
  range_middle: "cal-middle",
  range_end: "cal-end",
};

/** Only render this after a click. It reads the current date. */
export function Calendar({ value, onSave }: { value: Dates | null; onSave: (dates: Dates) => void }) {
  const twoMonths = useMediaQuery("(min-width: 48rem)");
  const [today] = useState(() => todayInLagos());
  const [range, setRange] = useState<DateRange | undefined>(
    value ? { from: isoToLocalDate(value.checkIn), to: isoToLocalDate(value.checkOut) } : undefined,
  );

  const from = range?.from ? localDateToIso(range.from) : null;
  const to = range?.to ? localDateToIso(range.to) : null;
  const complete = from && to && to > from ? { checkIn: from, checkOut: to } : null;
  const lastCheckIn = addDays(today, LIMITS.maxAdvanceDays);

  return (
    <div>
      <DayPicker
        mode="range"
        autoFocus
        resetOnSelect
        weekStartsOn={1}
        min={1}
        max={LIMITS.maxNights}
        numberOfMonths={twoMonths ? 2 : 1}
        defaultMonth={isoToLocalDate(value?.checkIn ?? today)}
        startMonth={isoToLocalDate(today)}
        endMonth={isoToLocalDate(lastCheckIn)}
        today={isoToLocalDate(today)}
        disabled={[{ before: isoToLocalDate(today) }, { after: isoToLocalDate(lastCheckIn) }]}
        selected={range}
        onSelect={setRange}
        classNames={classNames}
        components={{
          Chevron: ({ orientation }) =>
            orientation === "left" ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />,
        }}
      />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p aria-live="polite" className="text-[0.9375rem] text-mist">
          {complete ? (
            <>
              <span className="text-white">
                {formatDate(complete.checkIn)} to {formatDate(complete.checkOut)}
              </span>
              , {plural(nightsBetween(complete.checkIn, complete.checkOut), "night")}
            </>
          ) : from ? (
            "Now choose your check-out date."
          ) : (
            "Choose your check-in date."
          )}
        </p>
        <button
          type="button"
          disabled={!complete}
          onClick={() => complete && onSave(complete)}
          className="btn btn-red btn-sm w-full sm:w-auto"
        >
          Save dates
        </button>
      </div>
    </div>
  );
}
