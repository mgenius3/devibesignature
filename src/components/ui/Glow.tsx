/**
 * The red light. Every red area on the site comes from this one component.
 * x and y are the centre of the light, as a percentage of the parent.
 */
export function Glow({
  x,
  y,
  width,
  height = width,
  strength = 1,
}: {
  x: number;
  y: number;
  width: string;
  height?: string;
  strength?: number;
}) {
  return (
    <div
      aria-hidden
      className="glow"
      style={{ left: `${x}%`, top: `${y}%`, width, height, opacity: strength }}
    >
      <span />
    </div>
  );
}
