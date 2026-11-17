"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedLogo } from "@/components/animated-logo";
import { LOCKUP, LOCKUP_MARK_SCALE, LOGO_CAP, lockupLetterBoxes, logoLetterBoxes } from "@/lib/logo-geometry";

const KEY = "centricon-intro-seen";
const DRAW_MS = 2350; // rings + letters finish drawing
const MERGE_MS = 1380; // parts travel into the header logo (1.1s + letter stagger)
const SWAP_MS = 280; // real header logo fades in underneath, then the overlay is removed
const SKIP_FADE_MS = 420;

type Phase = "draw" | "merge" | "leaving" | "gone";

/**
 * First visit of a session: the logo draws itself, then MERGES into the header —
 * the rings shrink into the navbar mark and E-N-T-R-I-C-O-N fly from the vertical stack into the
 * horizontal wordmark, while the dark curtain lifts to reveal the hero.
 * Any click or key press skips it. Reduced motion never sees it (decided before first paint).
 */
export function Intro() {
  const [phase, setPhase] = useState<Phase>("draw");
  const [merging, setMerging] = useState(false);
  const logoWrap = useRef<HTMLDivElement>(null);

  // Timeline
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") {
      const raf = requestAnimationFrame(() => setPhase("gone"));
      return () => cancelAnimationFrame(raf);
    }
    const timers: number[] = [];
    const clear = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
    };
    const unbind = () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
    const finish = () => {
      unbind();
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      root.dataset.intro = "done";
      timers.push(
        window.setTimeout(() => {
          setPhase("gone");
          window.dispatchEvent(new Event("centricon:intro-done"));
        }, SWAP_MS),
      );
    };
    function skip() {
      unbind();
      clear();
      setPhase("leaving");
      timers.push(window.setTimeout(finish, SKIP_FADE_MS));
    }
    timers.push(
      window.setTimeout(() => {
        setMerging(true);
        setPhase("merge");
      }, DRAW_MS),
    );
    timers.push(window.setTimeout(finish, DRAW_MS + MERGE_MS));
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      clear();
      unbind();
    };
  }, []);

  // The merge: move each part onto its counterpart in the header logo.
  useEffect(() => {
    if (phase !== "merge") return;
    const svg = logoWrap.current?.querySelector("svg");
    const logo = document.querySelector<HTMLElement>("[data-site-logo]");
    if (!svg || !logo) return;
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        const R = svg.getBoundingClientRect();
        const L = logo.getBoundingClientRect();
        const k = R.height / 200; // logo user units → px
        const s = L.height / LOCKUP.height; // lockup user units → px
        if (!k || !s) return;
        const toUser = (x: number, y: number) => [
          (L.left + (x - LOCKUP.viewBoxX) * s - R.left) / k,
          (L.top + y * s - R.top) / k,
        ];

        const rings = svg.querySelector<SVGGElement>(".logo-rings");
        if (rings) {
          const [u, v] = toUser(0, 0);
          rings.style.transform = `translate(${u}px, ${v}px) scale(${(LOCKUP_MARK_SCALE * s) / k})`;
        }

        const m = (LOCKUP.cap * s) / k / LOGO_CAP;
        svg.querySelectorAll<SVGPathElement>(".logo-letter").forEach((el, i) => {
          const from = logoLetterBoxes[i];
          const to = lockupLetterBoxes[i + 1]; // index 0 is the wordmark's own "C"
          if (!from || !to) return;
          const [tu, tv] = toUser(to[0] + to[2] / 2, to[1] + to[3] / 2);
          const fx = from[0] + from[2] / 2;
          const fy = from[1] + from[3] / 2;
          el.style.transitionDelay = `${i * 30}ms`;
          el.style.transform = `translate(${tu - m * fx}px, ${tv - m * fy}px) scale(${m})`;
          el.style.fill = LOCKUP.letterFill;
        });
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div aria-hidden className="intro fixed inset-0 z-[100]">
      <div
        className={`absolute inset-0 bg-ground transition-opacity ease-brand ${phase === "draw" ? "opacity-100" : "opacity-0"}`}
        style={{
          transitionDuration: phase === "leaving" ? `${SKIP_FADE_MS}ms` : "1000ms",
          transitionDelay: phase === "merge" ? "200ms" : "0ms",
          transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      />
      <div
        ref={logoWrap}
        className={`absolute inset-0 flex items-center justify-center transition-opacity ease-brand ${phase === "leaving" ? "opacity-0" : "opacity-100"}`}
        style={{ transitionDuration: `${SKIP_FADE_MS}ms` }}
      >
        <AnimatedLogo trigger="mount" merged={merging} className="h-[min(42vh,320px)] w-auto" />
      </div>
    </div>
  );
}

/**
 * Runs before first paint. Marks the page as JS-enabled (so scroll reveals can start hidden),
 * decides whether the intro plays (first visit of the session, motion allowed), and sets a
 * failsafe that shows everything if the app script never starts.
 */
export function IntroScript() {
  const code = `(function(){var d=document.documentElement;d.classList.add("js");try{var skip=sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.intro=skip?"skip":"play";if(!skip)d.classList.add("intro-run")}catch(e){d.dataset.intro="skip"}setTimeout(function(){if(!window.__ctnReveal){d.classList.add("reveal-all");d.dataset.intro="skip"}},4000)})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
