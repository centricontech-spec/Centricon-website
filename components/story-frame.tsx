import { useId } from "react";
import type { RatioId, Shot } from "@/lib/shots";

export type ProductShape = "bottle" | "box" | "phone" | "jar" | "can" | "shoe" | "bag";

type Props = Shot & {
  ratio?: RatioId;
  product?: ProductShape;
  /** Small labels drawn in the frame corners, e.g. "01" and "3s". */
  label?: string;
  note?: string;
  /** Plays the camera move as a slow loop (on hover via CSS, or always with "always"). */
  motion?: "hover" | "always" | "none";
  seed?: number;
  className?: string;
};

const DIMS: Record<RatioId, [number, number]> = { "16:9": [320, 180], "9:16": [180, 320], "1:1": [240, 240] };

const PALETTE = {
  golden: { sky: ["#2b1d0c", "#b9741c", "#f5a524"], ground: ["#3b2610", "#120c05"], key: "#ffd591", rim: "#f5a524", ink: "#160f06" },
  studio: { sky: ["#1b1b1b", "#262626", "#3a3a3a"], ground: ["#2a2a2a", "#101010"], key: "#f4f4f4", rim: "#f5a524", ink: "#0d0d0d" },
  neon: { sky: ["#0c0c10", "#14131a", "#201a12"], ground: ["#16141a", "#08080a"], key: "#f5a524", rim: "#ffd591", ink: "#050506" },
  moody: { sky: ["#070707", "#0e0e0e", "#161616"], ground: ["#141414", "#050505"], key: "#bdbdbd", rim: "#f5a524", ink: "#030303" },
  daylight: { sky: ["#8f8f8f", "#bdbdbd", "#e8e6e1"], ground: ["#cfcdc8", "#8a8884"], key: "#ffffff", rim: "#f5a524", ink: "#2a2927" },
} as const;

/** Silhouettes drawn in a box whose bottom-centre is (0,0) and whose height is `h`. */
function productPath(shape: ProductShape, h: number): string {
  const n = (v: number) => (v * h).toFixed(1);
  switch (shape) {
    case "box":
      return `M${n(-0.36)} 0 L${n(-0.36)} ${n(-0.78)} L${n(-0.1)} ${n(-0.9)} L${n(0.36)} ${n(-0.78)} L${n(0.36)} 0 Z`;
    case "phone":
      return `M${n(-0.24)} ${n(-0.04)} Q${n(-0.24)} 0 ${n(-0.2)} 0 L${n(0.2)} 0 Q${n(0.24)} 0 ${n(0.24)} ${n(-0.04)} L${n(0.24)} ${n(-0.96)} Q${n(0.24)} ${n(-1)} ${n(0.2)} ${n(-1)} L${n(-0.2)} ${n(-1)} Q${n(-0.24)} ${n(-1)} ${n(-0.24)} ${n(-0.96)} Z`;
    case "jar":
      return `M${n(-0.34)} 0 L${n(-0.36)} ${n(-0.6)} Q${n(-0.36)} ${n(-0.7)} ${n(-0.28)} ${n(-0.7)} L${n(-0.3)} ${n(-0.7)} L${n(-0.3)} ${n(-0.86)} L${n(0.3)} ${n(-0.86)} L${n(0.3)} ${n(-0.7)} Q${n(0.36)} ${n(-0.7)} ${n(0.36)} ${n(-0.6)} L${n(0.34)} 0 Z`;
    case "can":
      return `M${n(-0.22)} 0 L${n(-0.22)} ${n(-0.92)} Q${n(-0.22)} ${n(-1)} ${n(-0.14)} ${n(-1)} L${n(0.14)} ${n(-1)} Q${n(0.22)} ${n(-1)} ${n(0.22)} ${n(-0.92)} L${n(0.22)} 0 Z`;
    case "shoe":
      return `M${n(-0.62)} 0 L${n(-0.62)} ${n(-0.42)} Q${n(-0.5)} ${n(-0.58)} ${n(-0.34)} ${n(-0.5)} Q${n(-0.1)} ${n(-0.22)} ${n(0.3)} ${n(-0.2)} Q${n(0.62)} ${n(-0.16)} ${n(0.64)} 0 Z`;
    case "bag":
      return `M${n(-0.38)} 0 L${n(-0.32)} ${n(-0.7)} L${n(0.32)} ${n(-0.7)} L${n(0.38)} 0 Z M${n(-0.16)} ${n(-0.7)} Q${n(-0.16)} ${n(-1)} 0 ${n(-1)} Q${n(0.16)} ${n(-1)} ${n(0.16)} ${n(-0.7)} L${n(0.1)} ${n(-0.7)} Q${n(0.1)} ${n(-0.93)} 0 ${n(-0.93)} Q${n(-0.1)} ${n(-0.93)} ${n(-0.1)} ${n(-0.7)} Z`;
    default: // bottle
      return `M${n(-0.2)} 0 L${n(-0.2)} ${n(-0.56)} Q${n(-0.2)} ${n(-0.68)} ${n(-0.09)} ${n(-0.74)} L${n(-0.09)} ${n(-0.86)} L${n(-0.12)} ${n(-0.86)} L${n(-0.12)} ${n(-1)} L${n(0.12)} ${n(-1)} L${n(0.12)} ${n(-0.86)} L${n(0.09)} ${n(-0.86)} L${n(0.09)} ${n(-0.74)} Q${n(0.2)} ${n(-0.68)} ${n(0.2)} ${n(-0.56)} L${n(0.2)} 0 Z`;
  }
}

function personPath(h: number): string {
  const n = (v: number) => (v * h).toFixed(1);
  // head, neck, shoulders, torso — bottom-centre origin
  return `M${n(-0.3)} 0 L${n(-0.3)} ${n(-0.5)} Q${n(-0.3)} ${n(-0.66)} ${n(-0.1)} ${n(-0.69)} L${n(-0.07)} ${n(-0.74)} Q${n(-0.17)} ${n(-0.8)} ${n(-0.17)} ${n(-0.89)} Q${n(-0.17)} ${n(-1)} 0 ${n(-1)} Q${n(0.17)} ${n(-1)} ${n(0.17)} ${n(-0.89)} Q${n(0.17)} ${n(-0.8)} ${n(0.07)} ${n(-0.74)} L${n(0.1)} ${n(-0.69)} Q${n(0.3)} ${n(-0.66)} ${n(0.3)} ${n(-0.5)} L${n(0.3)} 0 Z`;
}

/** Deterministic pseudo-random in 0..1 from a seed and an index. */
const rnd = (seed: number, i: number) => {
  const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function ridge(W: number, baseY: number, amp: number, seed: number, steps = 9): string {
  let d = `M0 ${baseY.toFixed(1)}`;
  for (let i = 0; i <= steps; i++) {
    const x = (W / steps) * i;
    const y = baseY - amp * (0.25 + 0.75 * rnd(seed, i));
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L${W} 400 L0 400 Z`;
}

/**
 * A storyboard frame drawn from a shot description — size, subject, light and camera move.
 * Pure SVG, so it renders on the server, costs nothing to run, and stays sharp at any size.
 */
export function StoryFrame({
  size,
  subject,
  light,
  move,
  ratio = "16:9",
  product = "bottle",
  label,
  note,
  motion = "hover",
  seed = 1,
  className = "",
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [W, H] = DIMS[ratio];
  const p = PALETTE[light];
  const unit = Math.min(W, H);

  const topDown = size === "top";
  const horizon = { wide: 0.6, medium: 0.68, close: 0.8, macro: 1.2, top: 2 }[size] * H;
  const subjectH = { wide: 0.26, medium: 0.5, close: 0.82, macro: 1.5, top: 0.5 }[size] * unit;
  const baseY = topDown ? H / 2 : size === "macro" ? H * 1.18 : Math.min(horizon + subjectH * 0.06, H * 0.97);
  const cx = W / 2 + (size === "wide" ? (rnd(seed, 3) - 0.5) * W * 0.24 : 0);
  const lightX = light === "moody" ? W * 0.16 : light === "studio" ? W * 0.5 : W * (0.68 + rnd(seed, 1) * 0.14);
  const lightY = light === "golden" ? horizon - unit * 0.04 : H * 0.14;

  const sil =
    subject === "person" ? personPath(subjectH) : subject === "title" || subject === "place" ? "" : productPath(product, subjectH);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden
      className={`story-frame sf-${motion} ${className}`}
      data-move={move}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="0.72" stopColor={p.sky[1]} />
          <stop offset="1" stopColor={p.sky[2]} />
        </linearGradient>
        <linearGradient id={`${uid}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.ground[0]} />
          <stop offset="1" stopColor={p.ground[1]} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.key} stopOpacity="0.95" />
          <stop offset="0.35" stopColor={p.key} stopOpacity="0.28" />
          <stop offset="1" stopColor={p.key} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.ink} />
          <stop offset="0.62" stopColor={p.ink} />
          <stop offset="1" stopColor={light === "daylight" ? "#4a4947" : "#3a3024"} />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <rect width={W} height={H} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        <g className="sf-scene" style={{ transformOrigin: `${cx}px ${Math.min(baseY, H) - subjectH / 2}px` }}>
          {/* backdrop */}
          <rect x={-W * 0.2} y={-H * 0.2} width={W * 1.4} height={H * 1.4} fill={`url(#${uid}-sky)`} />

          {/* light source */}
          {light === "neon" ? (
            <g>
              {[0.14, 0.3, 0.76, 0.9].map((fx, i) => (
                <g key={i}>
                  <rect x={W * fx - 1.2} y={H * (0.08 + rnd(seed, i) * 0.1)} width={2.4} height={H * (0.34 + rnd(seed, i + 4) * 0.2)} fill={i % 2 ? "#f4f4f4" : "#f5a524"} />
                  <ellipse cx={W * fx} cy={H * 0.32} rx={unit * 0.16} ry={unit * 0.34} fill={`url(#${uid}-glow)`} opacity={i % 2 ? 0.25 : 0.5} />
                </g>
              ))}
            </g>
          ) : (
            <ellipse
              cx={lightX}
              cy={lightY}
              rx={unit * (light === "studio" ? 0.7 : 0.46)}
              ry={unit * (light === "studio" ? 0.55 : 0.46)}
              fill={`url(#${uid}-glow)`}
              opacity={light === "moody" ? 0.55 : light === "daylight" ? 0.7 : 0.9}
            />
          )}
          {light === "golden" && <circle cx={lightX} cy={lightY} r={unit * 0.055} fill="#ffe2ad" />}
          {light === "moody" && (
            <path d={`M${lightX} ${-H * 0.05} L${cx + unit * 0.5} ${H * 1.05} L${cx - unit * 0.28} ${H * 1.05} Z`} fill={p.key} opacity="0.09" />
          )}

          {/* far and near ridges give "place" shots, and wide shots, some depth */}
          {!topDown && (subject === "place" || size === "wide") && (
            <>
              <path d={ridge(W, horizon, unit * 0.2, seed + 2)} fill={p.ground[0]} opacity="0.55" />
              <path d={ridge(W, horizon + unit * 0.03, unit * 0.11, seed + 7, 6)} fill={p.ground[0]} opacity="0.9" />
            </>
          )}

          {/* ground / surface */}
          {topDown ? (
            <g>
              <rect x={-W * 0.2} y={-H * 0.2} width={W * 1.4} height={H * 1.4} fill={`url(#${uid}-ground)`} opacity="0.85" />
              {[0.62, 0.46, 0.3].map((r, i) => (
                <circle key={i} cx={W / 2} cy={H / 2} r={unit * r} fill="none" stroke={p.key} strokeOpacity={0.1 + i * 0.05} strokeWidth="0.8" />
              ))}
            </g>
          ) : (
            <rect x={-W * 0.2} y={horizon} width={W * 1.4} height={H * 1.6} fill={`url(#${uid}-ground)`} />
          )}
          {!topDown && light === "neon" && (
            <g opacity="0.5">
              {[0.14, 0.3, 0.76, 0.9].map((fx, i) => (
                <rect key={i} x={W * fx - 1.6} y={horizon + 2} width={3.2} height={H * 0.3} fill={i % 2 ? "#f4f4f4" : "#f5a524"} opacity="0.35" />
              ))}
            </g>
          )}

          {/* subject */}
          {subject === "title" ? (
            <g>
              <rect x={W / 2 - unit * 0.34} y={H / 2 - unit * 0.075} width={unit * 0.68} height={unit * 0.07} rx="1.5" fill={p.key} opacity="0.92" />
              <rect x={W / 2 - unit * 0.22} y={H / 2 + unit * 0.04} width={unit * 0.38} height={unit * 0.035} rx="1" fill={p.key} opacity="0.5" />
              <circle cx={W / 2 + unit * 0.2} cy={H / 2 + unit * 0.0575} r={unit * 0.018} fill="#f5a524" />
            </g>
          ) : subject === "place" ? null : topDown ? (
            <g>
              <ellipse cx={cx + unit * 0.05} cy={H / 2 + unit * 0.05} rx={unit * 0.2} ry={unit * 0.2} fill="#000" opacity="0.35" />
              {subject === "person" ? (
                <g>
                  <ellipse cx={cx} cy={H / 2} rx={unit * 0.2} ry={unit * 0.11} fill={`url(#${uid}-body)`} />
                  <circle cx={cx} cy={H / 2} r={unit * 0.075} fill={p.ink} stroke={p.rim} strokeWidth="0.8" strokeOpacity="0.8" />
                </g>
              ) : (
                <rect x={cx - unit * 0.1} y={H / 2 - unit * 0.17} width={unit * 0.2} height={unit * 0.34} rx={unit * 0.03} fill={`url(#${uid}-body)`} stroke={p.rim} strokeWidth="0.8" strokeOpacity="0.8" />
              )}
              {subject === "hands" && (
                <g fill={p.ink} opacity="0.92">
                  <ellipse cx={cx - unit * 0.2} cy={H / 2 + unit * 0.02} rx={unit * 0.09} ry={unit * 0.055} />
                  <ellipse cx={cx + unit * 0.2} cy={H / 2 + unit * 0.02} rx={unit * 0.09} ry={unit * 0.055} />
                </g>
              )}
            </g>
          ) : (
            <g transform={`translate(${cx.toFixed(1)} ${baseY.toFixed(1)})`}>
              {size !== "macro" && <ellipse cx={subjectH * 0.08} cy={subjectH * 0.012} rx={subjectH * 0.42} ry={subjectH * 0.045} fill="#000" opacity="0.4" />}
              {subject === "hands" && (
                <path
                  d={`M${(-subjectH * 0.5).toFixed(1)} ${(subjectH * 0.2).toFixed(1)} Q${(-subjectH * 0.46).toFixed(1)} ${(-subjectH * 0.2).toFixed(1)} ${(-subjectH * 0.22).toFixed(1)} ${(-subjectH * 0.3).toFixed(1)} L${(subjectH * 0.22).toFixed(1)} ${(-subjectH * 0.3).toFixed(1)} Q${(subjectH * 0.46).toFixed(1)} ${(-subjectH * 0.2).toFixed(1)} ${(subjectH * 0.5).toFixed(1)} ${(subjectH * 0.2).toFixed(1)} Z`}
                  fill={p.ink}
                  opacity="0.85"
                  transform={`translate(0 ${(subjectH * 0.16).toFixed(1)})`}
                />
              )}
              {/* rim light: a copy of the silhouette peeking out on the side the light comes from */}
              <path
                d={sil}
                fill={p.rim}
                fillRule="evenodd"
                opacity="0.9"
                transform={`translate(${(lightX > cx ? 1 : -1) * Math.max(1, subjectH * 0.014)} ${-Math.max(0.6, subjectH * 0.008)})`}
              />
              <path d={sil} fill={`url(#${uid}-body)`} fillRule="evenodd" />
              {size === "macro" && (
                <rect x={-subjectH * 0.07} y={-subjectH * 0.9} width={subjectH * 0.035} height={subjectH * 0.8} rx={subjectH * 0.017} fill={p.key} opacity="0.16" />
              )}
            </g>
          )}

          {/* foreground haze */}
          <rect x={-W * 0.2} y={H * 0.55} width={W * 1.4} height={H * 0.7} fill={p.ground[1]} opacity={light === "daylight" ? 0.06 : 0.22} />
        </g>

        {/* vignette */}
        <rect width={W} height={H} fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth={unit * 0.16} style={{ filter: `blur(${(unit * 0.07).toFixed(1)}px)` }} />

        {/* camera move */}
        <g className="sf-arrow" fill="none" stroke="#f4f4f4" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
          {move === "push" &&
            [
              [0.1, 0.12, 1, 1],
              [0.9, 0.12, -1, 1],
              [0.1, 0.88, 1, -1],
              [0.9, 0.88, -1, -1],
            ].map(([fx, fy, sx, sy], i) => {
              const x = W * fx;
              const y = H * fy;
              const l = unit * 0.07;
              return <path key={i} d={`M${x} ${y} l${l * sx} ${l * sy} m${-l * 0.55 * sx} 0 l${l * 0.55 * sx} 0 l0 ${-l * 0.55 * sy}`} />;
            })}
          {move === "orbit" && (
            <path d={`M${W * 0.28} ${H * 0.86} Q${W * 0.5} ${H * 0.98} ${W * 0.72} ${H * 0.86} m-${unit * 0.05} -${unit * 0.01} l${unit * 0.05} ${unit * 0.01} l-${unit * 0.025} ${unit * 0.045}`} />
          )}
          {move === "pan" && (
            <path d={`M${W * 0.3} ${H * 0.9} L${W * 0.7} ${H * 0.9} m-${unit * 0.04} -${unit * 0.03} l${unit * 0.04} ${unit * 0.03} l-${unit * 0.04} ${unit * 0.03}`} />
          )}
          {move === "rise" && (
            <path d={`M${W * 0.93} ${H * 0.72} L${W * 0.93} ${H * 0.28} m-${unit * 0.03} ${unit * 0.04} l${unit * 0.03} -${unit * 0.04} l${unit * 0.03} ${unit * 0.04}`} />
          )}
          {move === "handheld" && (
            <path d={`M${W * 0.38} ${H * 0.9} q${W * 0.03} -${unit * 0.04} ${W * 0.06} 0 t${W * 0.06} 0 t${W * 0.06} 0 t${W * 0.06} 0`} />
          )}
        </g>

        {/* frame furniture */}
        <g stroke="#f4f4f4" strokeOpacity="0.55" strokeWidth="1" fill="none">
          {[
            [6, 6, 1, 1],
            [W - 6, 6, -1, 1],
            [6, H - 6, 1, -1],
            [W - 6, H - 6, -1, -1],
          ].map(([x, y, sx, sy], i) => (
            <path key={i} d={`M${x} ${y + 9 * sy} L${x} ${y} L${x + 9 * sx} ${y}`} />
          ))}
        </g>
        {label && (
          <text x="12" y="20" fill="#f4f4f4" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace" opacity="0.9">
            {label}
          </text>
        )}
        {note && (
          <text x={W - 12} y={H - 12} textAnchor="end" fill="#f4f4f4" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace" opacity="0.75">
            {note}
          </text>
        )}
      </g>
    </svg>
  );
}
