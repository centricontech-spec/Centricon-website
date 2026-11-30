import { capabilities } from "@/lib/site";

/** A tiny version of the logo's rings, used as the separator between capabilities. */
function RingMark() {
  return (
    <svg viewBox="0 0 50 100" aria-hidden className="h-[0.62em] w-auto shrink-0">
      <path d="M50 4 A46 46 0 0 0 50 96" fill="none" stroke="var(--amber)" strokeWidth="8" />
      <path d="M50 22 A28 28 0 0 0 50 78" fill="none" stroke="var(--steel-300)" strokeWidth="7" />
      <path d="M50 38 A12 12 0 0 0 50 62" fill="none" stroke="var(--steel-500)" strokeWidth="6" />
    </svg>
  );
}

function Group() {
  return (
    <div className="marquee-group">
      {capabilities.map((item) => (
        <span key={item} className="marquee-item">
          <span>{item}</span>
          <RingMark />
        </span>
      ))}
    </div>
  );
}

/**
 * Film-strip ticker between the hero and the first section: sprocket holes top and bottom,
 * capabilities running through it. Pure CSS transform animation, paused until first seen.
 */
export function Marquee() {
  return (
    <div className="marquee" data-reveal="marquee" aria-hidden>
      <div className="marquee-track">
        <Group />
        <Group />
      </div>
    </div>
  );
}
