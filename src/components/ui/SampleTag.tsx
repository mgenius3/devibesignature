/** Marks placeholder content. Set `sample: false` in src/content to remove it. */
export function SampleTag({ show, className = "" }: { show: boolean; className?: string }) {
  if (!show) return null;
  return (
    <span
      title="Placeholder details, to be replaced by the hotel"
      className={`inline-block rounded-md border border-line bg-night/80 px-2 py-0.5 text-xs font-medium text-mist ${className}`}
    >
      Sample
    </span>
  );
}
