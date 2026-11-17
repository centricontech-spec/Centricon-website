"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { HeroBackground, type HeroClip } from "@/components/hero-video";
import { ButtonLink } from "@/components/ui";
import { useMediaQuery } from "@/lib/hooks";
import { heroReel } from "@/lib/site";

/** Footage for the hero. Add entries here and point words at them with `clip` in lib/site.ts. */
const heroClips: Record<string, HeroClip> = {
  drop: {
    desktopMp4: "/video/hero/hero-desktop-1080.mp4",
    desktopWebm: "/video/hero/hero-desktop-1080.webm",
    mobileMp4: "/video/hero/hero-mobile-720x1280.mp4",
    posterDesktop: "/video/hero/hero-poster-desktop.jpg",
    posterMobile: "/video/hero/hero-poster-mobile.jpg",
  },
};
const DEFAULT_CLIP = "drop";
const WORD_MS = 2800;

const pad = (n: number) => String(n).padStart(2, "0");
const vars = (v: Record<string, string | number>) => v as CSSProperties;

function Word({ text, mode }: { text: string; mode: "static" | "in" | "out" }) {
  return (
    <span className={`roll-word roll-${mode}`}>
      {[...text].map((ch, i) => (
        <span key={i} style={vars({ "--c": i })}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

export function Hero({ lead }: { lead: string }) {
  const words = heroReel;
  const total = words.length;
  const sectionRef = useRef<HTMLElement>(null);
  const indexRef = useRef(0);
  const prevTimer = useRef(0);

  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [cycle, setCycle] = useState(0); // bumps on every change → restarts timer + progress bar
  const [running, setRunning] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)", true);

  const go = useCallback((next: number) => {
    const cur = indexRef.current;
    if (next === cur) return;
    indexRef.current = next;
    setPrev(cur);
    setIndex(next);
    setCycle((c) => c + 1);
    window.clearTimeout(prevTimer.current);
    prevTimer.current = window.setTimeout(() => setPrev(null), 750);
  }, []);

  // Start cycling after the intro (or after the headline has risen on later visits).
  useEffect(() => {
    if (reduced) return;
    const start = () => setRunning(true);
    if (document.documentElement.dataset.intro === "play") {
      window.addEventListener("centricon:intro-done", start, { once: true });
      return () => window.removeEventListener("centricon:intro-done", start);
    }
    const t = window.setTimeout(start, 1500);
    return () => window.clearTimeout(t);
  }, [reduced]);

  // Pause when the hero is off screen or the tab is hidden.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.clearTimeout(prevTimer.current);
    };
  }, []);

  const active = running && inView && pageVisible && !reduced;

  // Each change (or resume) starts a fresh full interval; the progress bar remounts with it.
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => go((indexRef.current + 1) % total), WORD_MS);
    return () => window.clearTimeout(t);
  }, [active, cycle, go, total]);

  const current = words[index];
  const clipId = current.clip && heroClips[current.clip] ? current.clip : DEFAULT_CLIP;
  const barKey = String(cycle);
  const sentence = `We make ${words.slice(0, -1).map((w) => w.word).join(", ")} and ${words[total - 1].word} — with AI.`;

  return (
    <section
      ref={sectionRef}
      className="hero relative flex min-h-[640px] flex-col justify-end overflow-hidden md:min-h-[min(100svh,960px)]"
      style={vars({ "--word-ms": `${WORD_MS}ms` })}
    >
      <div className="hero-bg absolute inset-0">
        <HeroBackground clips={heroClips} active={clipId} initial={DEFAULT_CLIP} playing={inView && pageVisible} />
      </div>

      <div className="hero-content relative mx-auto w-full max-w-[1440px] px-4 pb-12 pt-36 md:px-10 md:pb-16">
        {/* <p className="hero-fade mb-6 font-mono text-[13px] text-ink-muted md:mb-8">
          Centricon — an AI studio for video, design and software
        </p> */}

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <h1 className="hero-title font-display text-display-xl lg:col-span-8">
            <span className="sr-only">{sentence}</span>
            <span aria-hidden>
              <span className="hero-line">
                <span>We make</span>
              </span>
              <span className="hero-line">
                <span style={vars({ "--d": "90ms" })}>
                  <span className="roll">
                    {prev !== null && <Word key={`out-${prev}-${cycle}`} text={words[prev].word} mode="out" />}
                    <Word key={`in-${index}-${cycle}`} text={current.word} mode={cycle === 0 ? "static" : "in"} />
                  </span>
                </span>
              </span>
              {/* <span className="hero-line">
                <span style={vars({ "--d": "180ms" })}>with AI.</span>
              </span> */}
            </span>
          </h1>

          {/* Chapter index — desktop */}
          <div aria-hidden className="hero-fade hidden lg:col-span-4 lg:block">
            <p className="mb-4 font-brand text-label uppercase text-ink-muted">What we make</p>
            <ol>
              {words.map((w, i) => (
                <li key={w.word} className={`hx-item relative ${i === index ? "is-active" : ""}`}>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => go(i)}
                    className="flex w-full items-baseline gap-4 py-2 text-left"
                  >
                    <span className="w-6 font-mono text-[12px]">{pad(i + 1)}</span>
                    <span className="flex-1 text-[17px] font-medium">{w.word.charAt(0).toUpperCase() + w.word.slice(1)}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider">{w.group}</span>
                  </button>
                  <span className="hx-rail" />
                  {i === index && active && <span key={barKey} className="hx-progress" />}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="hero-fade mt-10 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="max-w-md text-lead text-ink/85">{lead}</p>
            {/* Compact progress — phones and tablets */}
            <div aria-hidden className="mt-6 flex items-center gap-3 font-mono text-[12px] text-ink-muted lg:hidden">
              <span>
                {pad(index + 1)} / {pad(total)}
              </span>
              <span className="relative h-px w-16 overflow-hidden bg-line">
                {active && <span key={barKey} className="hx-progress" />}
              </span>
              <span className="uppercase tracking-wider">{current.group}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/tools/brief">Get a free estimate</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Start a project
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
