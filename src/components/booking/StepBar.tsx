import { Check } from "lucide-react";
import { Star } from "@/components/ui/Icons";
import { STEPS, type Step } from "./BookingFlow";

const labels: Record<Step, string> = {
  dates: "Dates",
  room: "Room",
  extras: "Extras",
  details: "Your details",
  sent: "Request",
};

export function StepBar({
  current,
  canOpen,
  onOpen,
}: {
  current: Step;
  canOpen: (step: Step) => boolean;
  onOpen: (step: Step) => void;
}) {
  const currentIndex = STEPS.indexOf(current);
  return (
    <nav aria-label="Booking steps">
      <ol className="flex gap-2 sm:gap-3">
        {STEPS.map((step, index) => {
          const done = index < currentIndex;
          const active = step === current;
          return (
            <li key={step} className="min-w-0 flex-1">
              <button
                type="button"
                disabled={active || !canOpen(step)}
                aria-current={active ? "step" : undefined}
                aria-label={labels[step]}
                onClick={() => onOpen(step)}
                className={`group flex min-h-11 w-full flex-col justify-end gap-2.5 text-left text-[0.9375rem] transition-colors ${
                  active ? "font-semibold text-white" : "text-mist enabled:hover:text-white"
                }`}
              >
                <span className={`flex items-center gap-2 ${active ? "" : "max-sm:justify-center"}`}>
                  {active ? <Star className="size-3.5 shrink-0 text-red-lit" /> : null}
                  {done ? <Check aria-hidden className="size-4 shrink-0 text-red-soft" /> : null}
                  <span className={active ? "whitespace-nowrap" : "hidden truncate sm:block"}>{labels[step]}</span>
                </span>
                <span className="relative block h-0.5 w-full overflow-hidden rounded-full bg-line">
                  <span
                    className={`absolute inset-0 origin-left bg-red-lit transition-transform duration-700 ease-out-soft ${
                      done || active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
