"use client";

import { useEffect, useRef } from "react";
import { playSignatureLight } from "./playSignatureLight";

/** Sits behind every page. Stays empty for visitors who prefer reduced motion. */
export function SignatureLight() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      stop = calm.matches ? undefined : playSignatureLight(canvas);
    };
    sync();
    calm.addEventListener("change", sync);
    return () => {
      calm.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed top-0 left-0 h-lvh w-full" />;
}
