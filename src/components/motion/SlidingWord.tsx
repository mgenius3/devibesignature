/**
 * A large, faint script word that slides sideways behind a section as it scrolls past. It is decoration, so the word is
 * drawn from CSS and is not part of the page text. The parent section needs position: relative.
 */
export function SlidingWord({ word, y = 50, from = "right" }: { word: string; y?: number; from?: "left" | "right" }) {
  return <div aria-hidden className="sliding-word" data-word={word} data-from={from} style={{ top: `${y}%` }} />;
}
