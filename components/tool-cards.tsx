import Link from "next/link";
import type { CSSProperties } from "react";
import { ShaderFrame } from "@/components/shader-frame";
import { StoryFrame } from "@/components/story-frame";
import { Arrow } from "@/components/ui";
import { tools, type Tool } from "@/lib/site";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** A small live visual for each tool's card. */
function ToolVisual({ slug }: { slug: Tool["slug"] }) {
  if (slug === "brief")
    return (
      <div className="tool-visual brief-visual" aria-hidden>
        <ShaderFrame scene="silk" className="absolute inset-0 opacity-70" />
        <div className="relative grid h-full place-items-center">
          <div className="rounded-2xl border border-white/15 bg-black/50 px-6 py-5 text-center backdrop-blur-md">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink/70">Example estimate</p>
            <p className="mt-1 font-display text-[clamp(26px,3vw,38px)] tracking-tight">
              <span className="ticker">$1,250</span> – <span className="ticker">$2,400</span>
            </p>
            <p className="mt-1 text-[13px] text-ink/70">About 9 working days</p>
          </div>
        </div>
      </div>
    );
  if (slug === "storyboard")
    return (
      <div className="tool-visual grid grid-cols-3 gap-2 p-4" aria-hidden>
        {(
          [
            ["wide", "place", "golden", "rise"],
            ["close", "product", "moody", "orbit"],
            ["macro", "product", "studio", "push"],
          ] as const
        ).map(([size, subject, light, move], i) => (
          <div key={i} className="board-frame self-center" style={vars({ "--i": i })}>
            <StoryFrame size={size} subject={subject} light={light} move={move} label={`0${i + 1}`} motion="always" seed={i + 4} className="w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  if (slug === "prompt-lab")
    return (
      <div className="tool-visual relative p-5" aria-hidden>
        <ShaderFrame scene="ripple" className="absolute inset-0 opacity-60" />
        <div className="relative h-full rounded-xl border border-white/10 bg-black/55 p-4 font-mono text-[12px] leading-relaxed text-ink/85 backdrop-blur-md">
          <span className="text-amber">Close-up</span> of a frosted glass perfume bottle on a black mirrored plinth. <span className="text-amber">Smooth orbit</span>, 85mm lens, creamy
          bokeh. <span className="text-amber">Soft studio key light</span>
          <span className="caret" />
        </div>
      </div>
    );
  return (
    <div className="tool-visual relative" aria-hidden>
      <ShaderFrame scene="orb" className="absolute inset-0" />
      <span className="film-gate" />
    </div>
  );
}

export function ToolCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tools.map((t, i) => (
        <Link
          key={t.slug}
          href={t.href}
          transitionTypes={["nav-forward"]}
          data-reveal="card"
          style={vars({ "--i": i, "--cx": (i % 2) * 2 - 1, "--cx-sm": i % 2 ? 1 : -1 })}
          className="tool-card spot cv-card group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-ground"
        >
          <div className={`relative overflow-hidden border-b border-line ${compact ? "aspect-[16/7]" : "aspect-[16/9]"}`}>
            <ToolVisual slug={t.slug} />
          </div>
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 font-mono text-[12px] uppercase tracking-wider text-ink-muted">
              <span>{t.kicker}</span>
              <span>{t.time}</span>
            </div>
            <h3 className="mt-4 font-display text-heading">{t.name}</h3>
            <p className="mt-3 max-w-md text-ink-muted">{t.line}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-7 font-medium text-amber-text">
              {t.cta}
              <Arrow className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
