"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ShaderFrame } from "@/components/shader-frame";
import type { ShaderScene } from "@/lib/scenes";

/**
 * Wraps the "What we make" list. Hovering a row (anything with data-scene) floats a small live
 * frame beside the cursor that cuts to that service's scene. Desktop pointers only.
 */
export function HoverReel({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<ShaderScene>("silk");
  const [on, setOn] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    const c = card.current;
    if (!el || !c || !enabled) return;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0;
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      const tilt = Math.max(-8, Math.min(8, (tx - x) * 0.05));
      c.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left + 28;
      ty = e.clientY - r.top - 120;
      const row = (e.target as Element).closest<HTMLElement>("[data-scene]");
      if (row) {
        setScene(row.dataset.scene as ShaderScene);
        setOn(true);
      } else setOn(false);
    };
    const enter = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = tx = e.clientX - r.left + 28;
      y = ty = e.clientY - r.top - 120;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const leave = () => {
      setOn(false);
      cancelAnimationFrame(raf);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  return (
    <div ref={wrap} className="relative">
      {children}
      {enabled && (
        <div ref={card} aria-hidden className="pointer-events-none absolute left-0 top-0 z-10">
          <div className={`hover-reel ${on ? "is-on" : ""}`}>
            <ShaderFrame scene={scene} playing={on} className="size-full" />
          </div>
        </div>
      )}
    </div>
  );
}
