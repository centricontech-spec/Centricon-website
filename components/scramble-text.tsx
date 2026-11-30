"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789{}[]<>/=+";

/**
 * Engineering heading: characters resolve left to right out of random glyphs, like code compiling.
 * A hidden copy holds the final layout so nothing around it moves; screen readers get the plain text.
 */
export function ScrambleText({ text }: { text: string }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const live = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = live.current;
    const box = wrap.current;
    if (!el || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        box.setAttribute("data-on", "");
        const t0 = performance.now();
        const duration = 1100;
        let last = 0;
        const frame = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          if (now - last > 45 || p === 1) {
            last = now;
            let out = "";
            for (let i = 0; i < text.length; i++) {
              const ch = text[i];
              out += ch === " " || i / text.length < p ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
            }
            el.textContent = out;
          }
          if (p < 1) raf = requestAnimationFrame(frame);
          else el.textContent = text;
        };
        raf = requestAnimationFrame(frame);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(box);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text]);

  return (
    <span ref={wrap} className="scramble relative block">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible">{text}</span>
      <span ref={live} aria-hidden className="scramble-live absolute inset-0">
        {text}
      </span>
    </span>
  );
}
