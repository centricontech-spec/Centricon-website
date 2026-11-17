"use client";

import type Lenis from "lenis";
import { useEffect } from "react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Smooth wheel scrolling (Lenis) on desktop only. Phones and tablets keep native touch scrolling,
 * which is already smooth and is the fastest option there. Off for reduced motion.
 * Paused while the logo intro is on screen.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: Lenis | undefined;
    let cancelled = false;
    const onIntroDone = () => lenis?.start();

    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis = new LenisClass({ autoRaf: true, lerp: 0.12, anchors: { offset: -96 } });
      window.__lenis = lenis;
      if (document.documentElement.dataset.intro === "play") {
        lenis.stop();
        window.addEventListener("centricon:intro-done", onIntroDone, { once: true });
      }
    });

    return () => {
      cancelled = true;
      window.removeEventListener("centricon:intro-done", onIntroDone);
      lenis?.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  return null;
}
