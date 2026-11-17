"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { LeadCapture, fieldClass } from "@/components/lead-capture";
import { StoryFrame, type ProductShape } from "@/components/story-frame";
import {
  lenses,
  lights,
  looks,
  models,
  moves,
  ratios,
  shotSizes,
  subjects,
  writePrompt,
  type LensId,
  type LightId,
  type LookId,
  type ModelId,
  type MoveId,
  type PromptSpec,
  type RatioId,
  type SizeId,
  type SubjectId,
} from "@/lib/shots";
import { track } from "@/lib/track";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

type Preset = { name: string; spec: Omit<PromptSpec, "ratio" | "seconds"> & { shape: ProductShape } };

/** Starting points. Each one is a shot the studio would actually use. */
const presets: Preset[] = [
  { name: "Hero product orbit", spec: { size: "close", subject: "product", light: "studio", move: "orbit", lens: "85", look: "clean", what: "a frosted glass perfume bottle", action: "a thin mist curls around its base", where: "on a black mirrored plinth", shape: "bottle" } },
  { name: "Golden hour reveal", spec: { size: "wide", subject: "place", light: "golden", move: "rise", lens: "24", look: "film", what: "a lone cabin on a cliff edge", action: "long grass ripples in the wind", where: "above a calm sea", shape: "box" } },
  { name: "Neon street portrait", spec: { size: "medium", subject: "person", light: "neon", move: "handheld", lens: "35", look: "bold", what: "a woman in a reflective raincoat", action: "she turns toward the camera as rain falls", where: "on a narrow street at night", shape: "box" } },
  { name: "Macro droplets", spec: { size: "macro", subject: "product", light: "moody", move: "push", lens: "100", look: "clean", what: "a cold aluminium drink can", action: "condensation droplets slide down its side", where: "", shape: "can" } },
  { name: "Flat-lay unboxing", spec: { size: "top", subject: "hands", light: "daylight", move: "static", lens: "50", look: "doc", what: "hands opening a matte white box", action: "tissue paper unfolds to reveal the product", where: "on a pale oak table", shape: "box" } },
];

function Group<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: string; hint?: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="font-brand text-label uppercase text-ink-muted">{label}</legend>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((o) => (
          <button key={o.id} type="button" data-on={value === o.id || undefined} onClick={() => onChange(o.id)} className="opt">
            <span className="block text-[15px] font-medium">{o.label}</span>
            {o.hint && <span className="block text-[12px] text-ink-muted">{o.hint}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function PromptLab() {
  const first = presets[0].spec;
  const [spec, setSpec] = useState<PromptSpec>({ ...first, ratio: "16:9", seconds: 6 });
  const [shape, setShape] = useState<ProductShape>(first.shape);
  const [model, setModel] = useState<ModelId>("veo");
  const [copied, setCopied] = useState(false);
  const [touched, setTouched] = useState(false);
  const [preset, setPreset] = useState(0);

  const set = (patch: Partial<PromptSpec>) => {
    if (!touched) {
      setTouched(true);
      track("tool_start", { tool: "prompt-lab" });
    }
    setPreset(-1);
    setSpec((p) => ({ ...p, ...patch }));
  };
  const out = useMemo(() => writePrompt(spec, model), [spec, model]);
  const text = out.negative ? `${out.prompt}\n\nNegative prompt: ${out.negative}` : out.prompt;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      track("prompt_copy", { tool: "prompt-lab", model });
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* controls */}
      <div className="order-2 lg:order-1 lg:col-span-6">
        <p className="font-brand text-label uppercase text-ink-muted">Start from</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((p, i) => (
            <button
              key={p.name}
              type="button"
              data-on={preset === i || undefined}
              className="chip"
              onClick={() => {
                const { shape: sh, ...rest } = p.spec;
                setSpec((cur) => ({ ...cur, ...rest }));
                setShape(sh);
                setPreset(i);
              }}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-3">
          <label className="block">
            <span className="font-brand text-label uppercase text-ink-muted">What&apos;s in the shot</span>
            <input className={`${fieldClass} mt-3`} value={spec.what} onChange={(e) => set({ what: e.target.value })} placeholder="a frosted glass perfume bottle" maxLength={140} />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">What happens</span>
              <input className={fieldClass} value={spec.action ?? ""} onChange={(e) => set({ action: e.target.value })} placeholder="What happens (optional)" maxLength={140} />
            </label>
            <label className="block">
              <span className="sr-only">Where</span>
              <input className={fieldClass} value={spec.where ?? ""} onChange={(e) => set({ where: e.target.value })} placeholder="Where (optional)" maxLength={140} />
            </label>
          </div>
        </div>

        <div className="mt-10 grid gap-9">
          <Group label="Shot" options={shotSizes} value={spec.size} onChange={(v: SizeId) => set({ size: v })} />
          <Group label="Subject" options={subjects} value={spec.subject} onChange={(v: SubjectId) => set({ subject: v })} />
          <Group label="Light" options={lights} value={spec.light} onChange={(v: LightId) => set({ light: v })} />
          <Group label="Camera move" options={moves} value={spec.move} onChange={(v: MoveId) => set({ move: v })} />
          <Group label="Lens" options={lenses} value={spec.lens} onChange={(v: LensId) => set({ lens: v })} />
          <Group label="Look" options={looks} value={spec.look} onChange={(v: LookId) => set({ look: v })} />
          <div className="grid gap-9 sm:grid-cols-2">
            <Group label="Ratio" options={ratios} value={spec.ratio} onChange={(v: RatioId) => set({ ratio: v })} />
            <fieldset>
              <legend className="font-brand text-label uppercase text-ink-muted">Length</legend>
              <div className="mt-4 flex items-center gap-4">
                <input type="range" min={3} max={10} value={spec.seconds} onChange={(e) => set({ seconds: Number(e.target.value) })} className="range flex-1" aria-label="Length in seconds" />
                <span className="w-10 font-mono tabular-nums">{spec.seconds}s</span>
              </div>
            </fieldset>
          </div>
        </div>
      </div>

      {/* output */}
      <div className="order-1 lg:order-2 lg:col-span-6">
        <div className="sticky top-28">
          <div className="overflow-hidden rounded-[28px] border border-line bg-ground-deep">
            <div className={`lab-frame grid place-items-center bg-ground-deep p-4 ${spec.ratio === "9:16" ? "lab-tall" : ""}`}>
              <StoryFrame
                key={`${spec.size}${spec.subject}${spec.light}${spec.move}${spec.ratio}${shape}`}
                size={spec.size}
                subject={spec.subject}
                light={spec.light}
                move={spec.move}
                ratio={spec.ratio}
                product={shape}
                label="PREVIEW"
                note={`${spec.seconds}s · ${spec.ratio}`}
                motion="always"
                className={`lab-svg rounded-2xl ${spec.ratio === "9:16" ? "h-[380px] w-auto" : "w-full"}`}
              />
            </div>
            <div className="border-t border-line p-5 md:p-6">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Video model">
                {models.map((m) => (
                  <button key={m.id} type="button" role="tab" aria-selected={model === m.id} data-on={model === m.id || undefined} onClick={() => setModel(m.id)} className="chip chip-sm">
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[13px] text-ink-muted">{models.find((m) => m.id === model)?.note}</p>
              <div key={text} className="prompt-out mt-4 rounded-2xl bg-ground p-5 font-mono text-[13px] leading-relaxed text-ink/90" aria-live="polite">
                {out.prompt}
                {out.negative && (
                  <span className="mt-3 block text-ink-muted">
                    <span className="text-ink">Negative: </span>
                    {out.negative}
                  </span>
                )}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button type="button" onClick={copy} className="btn btn-amber inline-flex h-12 items-center gap-2.5 rounded-full bg-amber px-6 font-medium text-on-amber">
                  {copied ? "Copied to clipboard" : "Copy prompt"}
                </button>
                <span className="text-sm text-ink-muted">{text.length} characters</span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] border border-line p-6" style={vars({})}>
            <h3 className="font-display text-title">Get 20 tested prompts a month.</h3>
            <p className="mt-2 text-[15px] text-ink-muted">The prompts behind our own shots, with the settings that worked. One email a month.</p>
            <LeadCapture
              source="prompt-lab"
              summary={() => `Prompt pack signup. Last prompt built (${model}):\n${text}`}
              cta="Send me the prompts"
              className="mt-5"
              doneTitle="You're on the list."
              doneLine="The next prompt pack lands at the start of the month."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
