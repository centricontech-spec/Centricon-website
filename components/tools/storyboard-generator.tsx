"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { LeadCapture, fieldClass } from "@/components/lead-capture";
import { StoryFrame } from "@/components/story-frame";
import { Arrow, ButtonLink } from "@/components/ui";
import {
  categories,
  goalsList,
  localConcepts,
  platformsList,
  tones,
  type CategoryId,
  type Concept,
  type ConceptInput,
  type ConceptResult,
  type GoalId,
  type PlatformId,
  type ToneId,
} from "@/lib/concepts";
import { models, writePrompt, type ModelId } from "@/lib/shots";
import { track } from "@/lib/track";

const pad = (n: number) => String(n).padStart(2, "0");
const vars = (v: Record<string, string | number>) => v as CSSProperties;
const UNLOCK_KEY = "centricon-concepts-unlocked";

const examples = [
  { brand: "Noir Brew", product: "cold brew coffee in a matte black can", category: "drink", tone: "mysterious" },
  { brand: "Kora", product: "a vitamin C face serum in a frosted glass bottle", category: "beauty", tone: "calm" },
  { brand: "Stride", product: "a white running shoe with an amber sole", category: "fashion", tone: "bold" },
] as const;

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="font-brand text-label uppercase text-ink-muted">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" data-on={value === o.id || undefined} onClick={() => onChange(o.id)} className="chip">
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function CopyButton({ text, label = "Copy", onCopy }: { text: string; label?: string; onCopy?: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="chip chip-sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          onCopy?.();
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
    >
      {done ? "Copied" : label}
    </button>
  );
}

function ConceptCard({ concept, index, result, locked, model }: { concept: Concept; index: number; result: ConceptResult; locked: boolean; model: ModelId }) {
  const total = concept.shots.reduce((n, s) => n + s.seconds, 0);
  const vertical = result.ratio === "9:16";
  const promptFor = (i: number) => {
    const s = concept.shots[i];
    return writePrompt({ ...s, look: result.look, ratio: result.ratio }, model).prompt;
  };
  const allPrompts = concept.shots
    .map((s, i) => (s.subject === "title" ? null : `Shot ${pad(i + 1)} (${s.seconds}s): ${promptFor(i)}`))
    .filter(Boolean)
    .join("\n\n");

  return (
    <article className="concept relative overflow-hidden rounded-[28px] border border-line bg-ground" style={vars({ "--i": index })}>
      <header className="grid gap-6 border-b border-line p-6 md:grid-cols-12 md:p-8">
        <div className="md:col-span-7">
          <p className="font-mono text-[12px] uppercase tracking-wider text-ink-muted">
            Concept {pad(index + 1)} · {total}s · {result.ratio}
          </p>
          <h3 className="mt-3 font-display text-heading">{concept.title}</h3>
          <p className="mt-3 text-lead text-ink/90">{concept.hook}</p>
        </div>
        <div className="text-[15px] text-ink-muted md:col-span-5">
          <p>{concept.logline}</p>
          <p className="mt-3">
            <span className="text-ink">Why it works: </span>
            {concept.why}
          </p>
        </div>
      </header>

      <div className={locked ? "concept-locked" : undefined} aria-hidden={locked || undefined}>
        <ol className={`grid gap-4 p-6 md:p-8 ${vertical ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {concept.shots.map((s, i) => (
            <li key={i} className="shot" style={vars({ "--i": i })}>
              <StoryFrame
                size={s.size}
                subject={s.subject}
                light={s.light}
                move={s.move}
                ratio={result.ratio}
                product={result.shape}
                label={pad(i + 1)}
                note={`${s.seconds}s`}
                seed={index * 10 + i + 3}
                className="w-full rounded-xl"
              />
              <p className="mt-3 text-[15px] leading-snug">{s.beat}</p>
              {s.subject !== "title" && !locked && (
                <details className="prompt-details mt-2">
                  <summary className="cursor-pointer font-mono text-[12px] uppercase tracking-wider text-ink-muted hover:text-ink">Prompt</summary>
                  <p className="mt-2 rounded-lg bg-ground-deep p-3 font-mono text-[12px] leading-relaxed text-ink/85">{promptFor(i)}</p>
                  <div className="mt-2">
                    <CopyButton text={promptFor(i)} onCopy={() => track("prompt_copy", { tool: "storyboard" })} />
                  </div>
                </details>
              )}
            </li>
          ))}
        </ol>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-5 md:px-8">
          <p className="max-w-xl text-[15px] text-ink-muted">
            <span className="text-ink">Sound: </span>
            {concept.sound} <span className="text-ink">End line: </span>“{concept.endline}”
          </p>
          {!locked && <CopyButton text={allPrompts} label="Copy all prompts" onCopy={() => track("prompt_copy", { tool: "storyboard", all: true })} />}
        </footer>
      </div>
    </article>
  );
}

export function StoryboardGenerator() {
  const [input, setInput] = useState<ConceptInput>({ brand: "", product: "", category: "drink", tone: "premium", goal: "launch", platform: "social" });
  const [result, setResult] = useState<ConceptResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [model, setModel] = useState<ModelId>("veo");
  const [unlocked, setUnlocked] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const set = (patch: Partial<ConceptInput>) => setInput((p) => ({ ...p, ...patch }));

  async function generate(e?: FormEvent) {
    e?.preventDefault();
    if (input.product.trim().length < 3) return setError("Describe your product in a few words first.");
    setError("");
    setLoading(true);
    track("tool_start", { tool: "storyboard" });
    try {
      if (localStorage.getItem(UNLOCK_KEY) === "1") setUnlocked(true);
    } catch {}
    let data: ConceptResult;
    try {
      const res = await fetch("/api/concepts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input) });
      if (!res.ok) throw new Error();
      data = await res.json();
    } catch {
      data = localConcepts(input);
    }
    // a beat of anticipation even when the answer is instant
    await new Promise((r) => setTimeout(r, data.engine === "ai" ? 0 : 900));
    setResult(data);
    setLoading(false);
    track("tool_result", { tool: "storyboard", engine: data.engine });
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const summary = () =>
    result
      ? [
          "STORYBOARD CONCEPTS",
          `Brand: ${input.brand || "-"}`,
          `Product: ${input.product}`,
          `Tone: ${tones.find((t) => t.id === input.tone)?.label} · Goal: ${goalsList.find((g) => g.id === input.goal)?.label} · Platform: ${platformsList.find((p) => p.id === input.platform)?.label}`,
          "",
          ...result.concepts.map((c, i) => `${i + 1}. ${c.title}: ${c.hook}`),
        ].join("\n")
      : "";

  return (
    <div>
      <form onSubmit={generate} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="sr-only">Brand name</span>
              <input className={fieldClass} placeholder="Brand name" value={input.brand} onChange={(e) => set({ brand: e.target.value })} maxLength={40} />
            </label>
            <label className="block sm:col-span-2">
              <span className="sr-only">Your product</span>
              <input className={fieldClass} placeholder="Your product, e.g. a frosted glass serum bottle" value={input.product} onChange={(e) => set({ product: e.target.value })} maxLength={200} />
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            <span>Try:</span>
            {examples.map((ex) => (
              <button key={ex.brand} type="button" className="underline decoration-line-strong underline-offset-4 hover:text-ink" onClick={() => set({ ...ex })}>
                {ex.brand}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-7">
            <Choice label="Category" options={categories} value={input.category} onChange={(v: CategoryId) => set({ category: v })} />
            <Choice label="Tone" options={tones} value={input.tone} onChange={(v: ToneId) => set({ tone: v })} />
            <div className="grid gap-7 sm:grid-cols-2">
              <Choice label="Goal" options={goalsList} value={input.goal} onChange={(v: GoalId) => set({ goal: v })} />
              <Choice label="Main platform" options={platformsList} value={input.platform} onChange={(v: PlatformId) => set({ platform: v })} />
            </div>
          </div>
          {error && (
            <p role="alert" className="mt-5 text-sm text-amber-text">
              {error}
            </p>
          )}
          <button type="submit" disabled={loading} className="btn btn-amber mt-9 inline-flex h-14 items-center gap-3 rounded-full bg-amber px-8 text-lg font-medium text-on-amber disabled:opacity-70">
            {loading ? "Writing your concepts…" : result ? "Generate again" : "Generate three concepts"}
            <Arrow />
          </button>
        </div>

        {/* a live preview frame that reacts to the choices */}
        <div className="lg:col-span-5">
          <div className={`preview-stack ${loading ? "is-loading" : ""}`}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="preview-card" style={vars({ "--i": i })}>
                <StoryFrame
                  size={(["wide", "close", "macro"] as const)[i]}
                  subject={i === 0 ? "place" : "product"}
                  light={tones.find((t) => t.id === input.tone)!.light}
                  move={(["rise", "orbit", "push"] as const)[i]}
                  ratio="16:9"
                  product={categories.find((c) => c.id === input.category)!.shape}
                  label={pad(i + 1)}
                  motion="always"
                  seed={i + 1}
                  className="w-full rounded-2xl"
                />
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-ink-muted">Every concept comes with a storyboard, a shot list and prompts.</p>
        </div>
      </form>

      {result && (
        <div ref={resultsRef} className="tool-anchor mt-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-brand text-label uppercase text-ink-muted">Your concepts</p>
              <h2 className="mt-4 font-display text-display-m">Three ways to film {input.brand.trim() || "it"}.</h2>
            </div>
            <label className="flex items-center gap-3 text-sm text-ink-muted">
              Prompts written for
              <select value={model} onChange={(e) => setModel(e.target.value as ModelId)} className="h-10 rounded-full border border-line bg-ground-deep px-4 text-ink focus:border-amber focus:outline-none">
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div key={result.concepts.map((c) => c.id).join()} className="mt-10 grid gap-8">
            {result.concepts.map((c, i) => (
              <ConceptCard key={c.id} concept={c} index={i} result={result} locked={!unlocked && i > 0} model={model} />
            ))}
          </div>

          {!unlocked && (
            <div className="unlock relative -mt-[22rem] rounded-[28px] border border-amber/40 bg-ground/90 p-6 backdrop-blur-xl md:mx-10 md:p-10">
              <p className="font-brand text-label uppercase text-amber-text">Unlock concepts 02 and 03</p>
              <h3 className="mt-4 max-w-2xl font-display text-heading">Get the full storyboards, every prompt, and a note from our team on which one we&apos;d make.</h3>
              <LeadCapture
                source="storyboard"
                summary={summary}
                cta="Unlock all three"
                company
                className="mt-8"
                onDone={() => {
                  setUnlocked(true);
                  try {
                    localStorage.setItem(UNLOCK_KEY, "1");
                  } catch {}
                }}
              />
            </div>
          )}

          {unlocked && (
            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-line p-6 md:p-10">
              <div>
                <h3 className="font-display text-heading">Like one of these? We can make it real.</h3>
                <p className="mt-2 text-ink-muted">Turn a concept into a costed brief in two minutes.</p>
              </div>
              <ButtonLink href="/tools/brief">Get a price for it</ButtonLink>
            </div>
          )}

          <p className="mt-8 text-center text-sm text-ink-muted">
            {result.engine === "ai" ? "Written by Claude for your brief." : "Written by our concept engine from the studio's own ad structures."} Frames are
            storyboard sketches, not final footage.
          </p>
        </div>
      )}
    </div>
  );
}
