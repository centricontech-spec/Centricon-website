"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LOGO_VIEWBOX, logoGradients, logoLetters, logoRings } from "@/lib/logo-geometry";

type Props = {
  /** "mount": play as soon as it renders. "inView": play the first time it scrolls into view. */
  trigger?: "mount" | "inView";
  /** false = the four rings only (a decorative mark, no ENTRICON). */
  letters?: boolean;
  /** Intro only: stop the draw animation so the parts can be moved into the header logo. */
  merged?: boolean;
  className?: string;
};

/**
 * The Centricon logo, drawn on: the four rings trace from the top, inner ring first and the amber ring last,
 * then ENTRICON fades in letter by letter, top to bottom. Total ≈ 2.2s.
 * Without JavaScript, or with reduced motion, it simply shows the finished logo.
 */
export function AnimatedLogo({ trigger = "inView", letters = true, merged = false, className = "" }: Props) {
  const ref = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [state, setState] = useState<"static" | "ready" | "play">("static");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    if (trigger === "mount") {
      const raf = requestAnimationFrame(() => setState("play"));
      return () => cancelAnimationFrame(raf);
    }
    // First callback tells us where it starts: off screen → hide it ("ready"), on screen → play.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("play");
          io.disconnect();
        } else {
          setState("ready");
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger]);

  return (
    <svg
      ref={ref}
      viewBox={letters ? LOGO_VIEWBOX : "0 0 100 200"}
      role={letters ? "img" : undefined}
      aria-label={letters ? "Centricon" : undefined}
      aria-hidden={letters ? undefined : true}
      data-logo-state={merged ? "merged" : state}
      className={`animated-logo ${className}`}
    >
      <defs>
        {logoGradients.map((g) => (
          <linearGradient key={g.id} id={`${uid}-${g.id}`} x1="0" y1={g.y1} x2="0" y2={g.y2} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={g.from} />
            <stop offset="1" stopColor={g.to} />
          </linearGradient>
        ))}
      </defs>
      <g className="logo-rings">
        {logoRings.map((r, i) => (
          <path
            key={i}
            d={r.d}
            fill="none"
            stroke={r.gradient ? `url(#${uid}-${r.stroke})` : r.stroke}
            strokeWidth={r.width}
            pathLength={1}
            className="logo-ring"
            style={{ animationDelay: `${r.delay}ms` }}
          />
        ))}
      </g>
      {letters && (
        <g className="logo-letters">
          {logoLetters.map((l, i) => (
            <path
              key={i}
              d={l.d}
              fill={l.fill}
              className="logo-letter"
              style={{ animationDelay: `${1150 + i * 70}ms` }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
