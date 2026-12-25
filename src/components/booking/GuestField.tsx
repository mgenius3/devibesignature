"use client";

import { Minus, Plus, Users } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { clampParty, describeParty, LIMITS, type Party } from "@/lib/booking";

const rows = [
  { key: "adults", label: "Adults", hint: "18 and over", min: 1, max: LIMITS.maxAdults },
  { key: "children", label: "Children", hint: "Under 18", min: 0, max: LIMITS.maxChildren },
  { key: "rooms", label: "Rooms", hint: "At least one adult in each", min: 1, max: LIMITS.maxRooms },
] as const;

export function GuestField({
  value,
  onChange,
  side = "bottom",
}: {
  value: Party;
  onChange: (party: Party) => void;
  side?: "top" | "bottom";
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useLayoutEffect(() => () => setOpen(false), []);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center gap-3.5 rounded-control px-4 py-3 text-left transition-colors hover:bg-raised"
      >
        <Users className="size-5 shrink-0 text-red-soft" />
        <span className="min-w-0">
          <span className="block text-sm text-mist">Guests</span>
          <span className="block truncate font-semibold">{describeParty(value)}</span>
        </span>
      </button>

      {open ? (
        <div
          id={panelId}
          role="group"
          aria-label="Guests and rooms"
          className={`pop-in absolute inset-x-0 z-40 rounded-card border border-line bg-coal p-5 shadow-[0_1.5rem_4rem_rgb(0_0_0/0.75)] md:left-auto md:w-80 ${
            side === "top" ? "bottom-[calc(100%+0.75rem)]" : "top-[calc(100%+0.75rem)]"
          }`}
        >
          {rows.map(({ key, label, hint, min, max }) => {
            const limit = key === "rooms" ? Math.min(max, value.adults) : max;
            const change = (by: number) => onChange(clampParty({ ...value, [key]: value[key] + by }));
            return (
              <div key={key} className="flex items-center justify-between gap-4 py-2.5">
                <div>
                  <p className="font-semibold">{label}</p>
                  <p className="text-sm text-mist">{hint}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Fewer ${label.toLowerCase()}`}
                    disabled={value[key] <= min}
                    onClick={() => change(-1)}
                    className="grid size-11 place-items-center rounded-control border border-line transition-colors hover:border-red disabled:opacity-35 disabled:hover:border-line"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span aria-live="polite" className="w-8 text-center font-semibold tabular-nums">
                    {value[key]}
                  </span>
                  <button
                    type="button"
                    aria-label={`More ${label.toLowerCase()}`}
                    disabled={value[key] >= limit}
                    onClick={() => change(1)}
                    className="grid size-11 place-items-center rounded-control border border-line transition-colors hover:border-red disabled:opacity-35 disabled:hover:border-line"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>
            );
          })}
          <button type="button" onClick={() => setOpen(false)} className="btn btn-dark btn-sm mt-3 w-full">
            Done
          </button>
        </div>
      ) : null}
    </div>
  );
}
