"use client";

import { CalendarDays, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { formatDate, type Dates } from "@/lib/booking";
import { Calendar } from "./Calendar";

export function DateRangeField({
  value,
  onChange,
  open,
  onOpenChange,
}: {
  value: Dates | null;
  onChange: (dates: Dates) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => onOpenChange(true)}
        className="flex w-full items-center gap-3.5 rounded-control px-4 py-3 text-left transition-colors hover:bg-raised"
      >
        <CalendarDays className="size-5 shrink-0 text-red-soft" />
        <span className="grid min-w-0 flex-1 grid-cols-2 gap-3">
          {(["checkIn", "checkOut"] as const).map((key) => (
            <span key={key} className="min-w-0">
              <span className="block text-sm text-mist">{key === "checkIn" ? "Check-in" : "Check-out"}</span>
              <span className="block truncate font-semibold">{value ? formatDate(value[key]) : "Add date"}</span>
            </span>
          ))}
        </span>
      </button>
      <Modal open={open} onClose={() => onOpenChange(false)} label="Choose your dates">
        <div className="p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl">When are you coming?</h2>
            <button
              type="button"
              aria-label="Close calendar"
              onClick={() => onOpenChange(false)}
              className="-mr-2 grid size-11 place-items-center rounded-control text-mist hover:text-white"
            >
              <X className="size-5" />
            </button>
          </div>
          <Calendar
            value={value}
            onSave={(dates) => {
              onChange(dates);
              onOpenChange(false);
            }}
          />
        </div>
      </Modal>
    </>
  );
}
