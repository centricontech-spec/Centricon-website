"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ShaderFrame } from "@/components/shader-frame";
import { Arrow } from "@/components/ui";
import type { WorkItem } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

export function WorkMedia({ item, className = "" }: { item: WorkItem; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  if (item.video)
    return <video ref={ref} src={item.video} poster={item.poster} muted loop playsInline preload="metadata" className={`size-full object-cover ${className}`} />;
  return <ShaderFrame scene={item.scene} className={`size-full ${className}`} />;
}

/**
 * A horizontal film strip that moves sideways as you scroll down (desktop). The section pins while
 * the strip passes; on phones it is a normal swipeable row.
 */
export function WorkReel({ items }: { items: WorkItem[] }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const size = () => {
      if (!desktop.matches || reduced.matches) {
        s.style.height = "";
        t.style.transform = "";
        return;
      }
      const distance = t.scrollWidth - window.innerWidth + 80;
      s.style.height = `${Math.max(window.innerHeight, window.innerHeight + distance)}px`;
      s.dataset.distance = String(distance);
      frame();
    };
    const frame = () => {
      raf = 0;
      if (!desktop.matches || reduced.matches) return;
      const r = s.getBoundingClientRect();
      const distance = Number(s.dataset.distance || 0);
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      t.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      t.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    size();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", size);
    desktop.addEventListener("change", size);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", size);
      desktop.removeEventListener("change", size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={section} className="work-reel relative">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div ref={track} className="reel-track flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:px-10 lg:snap-none lg:overflow-visible lg:pb-0">
          {items.map((w, i) => (
            <Link
              key={w.slug}
              href="/work"
              transitionTypes={["nav-forward"]}
              className="reel-card group relative shrink-0 snap-start overflow-hidden rounded-[24px] border border-line"
              style={{ "--i": i } as CSSProperties}
            >
              <div className="reel-media absolute inset-0">
                <WorkMedia item={w} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[12px] uppercase tracking-wider text-ink/70">
                  {pad(i + 1)} · {w.kind}
                </p>
                <h3 className="mt-2 font-display text-title">{w.title}</h3>
                <p className="mt-2 max-w-sm text-[15px] text-ink/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100">{w.line}</p>
              </div>
              <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-white/20 bg-black/30 backdrop-blur transition group-hover:border-amber group-hover:bg-amber group-hover:text-on-amber">
                <Arrow className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
