"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not([data-in]), .reveal:not([data-in])";

/**
 * One IntersectionObserver for the whole site. Anything with `data-reveal` (or the older `.reveal`
 * class) gets `data-in` the first time it scrolls into view; CSS in globals.css decides what that
 * looks like for each section. Elements are unobserved after they reveal, so nothing runs while
 * scrolling. New elements (client-side navigation) are picked up by a MutationObserver.
 */
export function RevealObserver() {
  useEffect(() => {
    const w = window as Window & { __ctnReveal?: boolean };
    w.__ctnReveal = true;
    const root = document.documentElement;
    root.classList.remove("reveal-all");

    if (!("IntersectionObserver" in window)) {
      root.classList.add("reveal-all");
      return;
    }

    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();

    let raf = 0;
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node instanceof Element && (node.matches(SELECTOR) || node.querySelector(SELECTOR))) {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(scan);
            return;
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
