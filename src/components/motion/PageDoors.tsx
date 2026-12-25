"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

/** Plays when the page changes. Skipped on first load, where the hero has its own opening. */
export function PageDoors() {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [hasMoved, setHasMoved] = useState(false);
  if (!hasMoved && pathname !== firstPath) setHasMoved(true);
  if (!hasMoved) return null;

  return (
    <div key={pathname} aria-hidden className="doors pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      <span className="absolute inset-y-0 left-0 w-1/2 border-r border-red-lit bg-night bg-[linear-gradient(to_left,rgb(190_32_30/0.6),rgb(110_24_25/0.25)_4rem,transparent_11rem)]" />
      <span className="absolute inset-y-0 right-0 w-1/2 border-l border-red-lit bg-night bg-[linear-gradient(to_right,rgb(190_32_30/0.6),rgb(110_24_25/0.25)_4rem,transparent_11rem)]" />
    </div>
  );
}
