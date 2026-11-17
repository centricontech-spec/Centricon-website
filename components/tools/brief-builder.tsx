"use client";

import { useMemo, useRef, useState } from "react";
import { CountUp } from "@/components/count-up";
import { LeadCapture } from "@/components/lead-capture";
import { ShaderFrame } from "@/components/shader-frame";
import { Arrow } from "@/components/ui";
import { addOns, deadlines, estimate, money, priceServices, pricing } from "@/lib/pricing";
import { videoServices } from "@/lib/site";
import { track } from "@/lib/track";

const platforms = ["Instagram", "TikTok", "YouTube", "Website", "Paid ads", "TV or cinema", "An event"];
const goals = ["Launch something new", "Sell a product", "Grow on social", "Explain or train", "Promote a release", "Reach a new market"];
const STEPS = ["Format", "Size", "Where", "Extras", "Deadline", "About you"] as const;
const pad = (n: number) => String(n).padStart(2, "0");

type State = {
  service: string;
  length: string;
  platforms: string[];
  goal: string;
  languages: number;
  versions: number;
  addOns: string[];
  deadline: string;
  about: string;
};

const START: State = { service: "", length: "", platforms: [], goal: "", languages: 1, versions: 1, addOns: [], deadline: "", about: "" };

function Stepper({ label, hint, value, onChange, max = 8 }: { label: string; hint: string; value: number; onChange: (n: number) => void; max?: number }) {
  return (
    <div className="flex items-center justify-between gap-6 rounded-2xl border border-line px-5 py-4">
      <div>
        <p className="font-medium">{label}</p>
        <p className="text-sm text-ink-muted">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= 1} onClick={() => onChange(value - 1)} className="stepper-btn">
          −
        </button>
        <span className="w-6 text-center font-mono tabular-nums">{value}</span>
        <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="stepper-btn">
          +
        </button>
      </div>
    </div>
  );
}

export function BriefBuilder() {
  const [s, setS] = useState<State>(START);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const top = useRef<HTMLDivElement>(null);

  const service = priceServices.find((p) => p.slug === s.service);
  const scene = videoServices.find((v) => v.slug === s.service)?.scene ?? "ripple";
  const est = useMemo(
    () => estimate({ service: s.service, length: s.length, languages: s.languages, versions: s.versions, addOns: s.addOns, deadline: s.deadline }),
    [s.service, s.length, s.languages, s.versions, s.addOns, s.deadline],
  );
  const multilingual = s.service === "ai-avatars" || s.service === "localisation";

  const set = (patch: Partial<State>) => {
    if (!started.current) {
      started.current = true;
      track("tool_start", { tool: "brief" });
    }
    setS((prev) => ({ ...prev, ...patch }));
  };
  const go = (n: number) => {
    setDir(n > step ? "fwd" : "back");
    setStep(n);
    track("tool_step", { tool: "brief", step: n + 1 });
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start" });
  };
  const next = () => (step < STEPS.length - 1 ? go(step + 1) : finish());
  const finish = () => {
    setDone(true);
    track("tool_result", { tool: "brief", service: s.service });
    top.current?.scrollIntoView({ block: "start" });
  };
  const toggle = (key: "platforms" | "addOns", v: string) => set({ [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] });

  const canNext = [Boolean(s.service), Boolean(s.length), true, true, Boolean(s.deadline), true][step];

  const lines: [string, string][] = est
    ? [
        ["Format", est.service.name],
        ["Size", est.length.label],
        ...(s.goal ? ([["Goal", s.goal]] as [string, string][]) : []),
        ...(s.platforms.length ? ([["Runs on", s.platforms.join(", ")]] as [string, string][]) : []),
        ...(multilingual && s.languages > 1 ? ([["Languages", String(s.languages)]] as [string, string][]) : []),
        ...(s.versions > 1 ? ([["Versions to test", String(s.versions)]] as [string, string][]) : []),
        ...(s.addOns.length ? ([["Extras", s.addOns.map((id) => addOns.find((a) => a.id === id)?.label).join(", ")]] as [string, string][]) : []),
        ...(s.deadline ? ([["Deadline", est.deadline.label]] as [string, string][]) : []),
      ]
    : [];

  const summary = () =>
    [
      "VIDEO BRIEF",
      ...lines.map(([k, v]) => `${k}: ${v}`),
      ...(s.about.trim() ? [`About: ${s.about.trim()}`] : []),
      "",
      est ? (pricing.showPrices ? `Estimate shown: ${money(est.low)} to ${money(est.high)}` : "Estimate: to be quoted") : "",
      est ? `Timeline shown: about ${est.days} working days` : "",
    ]
      .filter((l, i, a) => l !== "" || a[i - 1] !== "")
      .join("\n");

  const download = () => {
    const blob = new Blob([`${summary()}\n\nBuilt with the Centricon Video Brief Builder\n`], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "centricon-video-brief.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  /* ------------------------------------------------------------------ result */
  if (done && est) {
    return (
      <div ref={top} className="tool-anchor">
        <div key="result" className="step step-fwd grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-brand text-label uppercase text-ink-muted">Your estimate</p>
            {pricing.showPrices ? (
              <p className="estimate mt-5 font-display text-display-l">
                <CountUp value={est.low} format={(n) => money(Math.round(n / 10) * 10)} ms={1100} />
                <span className="mx-[0.18em] text-ink-muted">–</span>
                <CountUp value={est.high} format={(n) => money(Math.round(n / 10) * 10)} ms={1400} />
              </p>
            ) : (
              <p className="mt-5 font-display text-display-m">Your quote arrives within 24 hours.</p>
            )}
            <p className="mt-4 max-w-xl text-ink-muted">
              {pricing.showPrices
                ? "A realistic range for this brief. The exact quote depends on the script and how many scenes it needs, and we confirm it before any work starts."
                : "Send the brief and we'll reply with a fixed quote and a plan."}
            </p>

            <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
              <div className="bg-ground p-6">
                <dt className="font-brand text-label uppercase text-ink-muted">Timeline</dt>
                <dd className="mt-3 font-display text-heading">
                  <CountUp value={est.days} ms={1200} /> working days
                </dd>
                <dd className="mt-1 text-sm text-ink-muted">From approved script to final delivery.</dd>
              </div>
              <div className="bg-ground p-6">
                <dt className="font-brand text-label uppercase text-ink-muted">What we&apos;d make</dt>
                <dd className="mt-3 text-[17px] leading-snug">{est.service.format}</dd>
              </div>
            </dl>

            <div className="mt-10 rounded-3xl border border-line p-6 md:p-8">
              <h3 className="font-display text-title">Get this brief in your inbox, and a fixed quote.</h3>
              <p className="mt-2 text-ink-muted">We&apos;ll reply with a plan for exactly this project. No obligation.</p>
              <LeadCapture
                source="brief"
                summary={summary}
                cta="Send my brief"
                company
                className="mt-6"
                doneTitle="Brief received."
                doneLine="We'll reply with a fixed quote and a plan within 24 hours on weekdays."
              />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-line">
              <ShaderFrame scene={scene} className="aspect-video" />
              <div className="p-6">
                <p className="font-brand text-label uppercase text-ink-muted">Your brief</p>
                <dl className="mt-4 divide-y divide-line">
                  {lines.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 py-2.5 text-[15px]">
                      <dt className="text-ink-muted">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                {s.about.trim() && <p className="mt-4 text-[15px] text-ink-muted">“{s.about.trim()}”</p>}
                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" onClick={download} className="chip">
                    Download brief
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      go(0);
                    }}
                    className="chip"
                  >
                    Edit answers
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ steps */
  return (
    <div ref={top} className="tool-anchor grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8">
        {/* progress */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[13px] text-ink-muted">
            {pad(step + 1)} / {pad(STEPS.length)}
          </span>
          <ol className="flex flex-1 gap-1.5" aria-label="Progress">
            {STEPS.map((name, i) => (
              <li key={name} className="flex-1">
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => go(i)}
                  aria-label={`Step ${i + 1}: ${name}`}
                  aria-current={i === step ? "step" : undefined}
                  className="progress-seg"
                  data-state={i < step ? "done" : i === step ? "now" : "todo"}
                />
              </li>
            ))}
          </ol>
        </div>

        <div key={step} className={`step step-${dir} mt-10 min-h-[420px]`}>
          {step === 0 && (
            <fieldset>
              <legend className="font-display text-display-m">What do you need made?</legend>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {priceServices.map((p, i) => {
                  const info = videoServices.find((v) => v.slug === p.slug);
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      data-on={s.service === p.slug || undefined}
                      onClick={() => {
                        set({ service: p.slug, length: "" });
                        setTimeout(() => go(1), 260);
                      }}
                      className="tile text-left"
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <span className="font-mono text-[12px] text-ink-muted">{pad(i + 1)}</span>
                      <span className="mt-6 block font-display text-title">{p.name}</span>
                      <span className="mt-2 block text-[15px] text-ink-muted">{info?.line}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 1 && service && (
            <fieldset>
              <legend className="font-display text-display-m">How big is it?</legend>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {service.lengths.map((l, i) => (
                  <button
                    key={l.id}
                    type="button"
                    data-on={s.length === l.id || undefined}
                    onClick={() => {
                      set({ length: l.id });
                      setTimeout(() => go(2), 260);
                    }}
                    className="tile text-left"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="size-bars" aria-hidden>
                      {[0, 1, 2].map((b) => (
                        <i key={b} data-on={b <= i || undefined} />
                      ))}
                    </span>
                    <span className="mt-6 block font-display text-title">{l.label}</span>
                    <span className="mt-2 block text-[15px] text-ink-muted">About {l.days} working days</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-display-m">Where will it run, and why?</h2>
              <p className="mt-3 text-ink-muted">Pick any that apply. Every ratio you need is included.</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {platforms.map((p) => (
                  <button key={p} type="button" data-on={s.platforms.includes(p) || undefined} onClick={() => toggle("platforms", p)} className="chip chip-lg">
                    {p}
                  </button>
                ))}
              </div>
              <p className="mt-10 font-brand text-label uppercase text-ink-muted">The goal</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {goals.map((g) => (
                  <button key={g} type="button" data-on={s.goal === g || undefined} onClick={() => set({ goal: s.goal === g ? "" : g })} className="chip chip-lg">
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-display text-display-m">Anything extra?</h2>
              <p className="mt-3 text-ink-muted">All optional. Skip it if you&apos;re not sure.</p>
              <div className="mt-8 grid gap-3 md:grid-cols-2">
                {multilingual && <Stepper label="Languages" hint="Same video, lip-synced per language." value={s.languages} onChange={(n) => set({ languages: n })} />}
                <Stepper label="Versions to A/B test" hint="Different hooks or endings." value={s.versions} onChange={(n) => set({ versions: n })} max={6} />
                {addOns.map((a) => (
                  <button key={a.id} type="button" data-on={s.addOns.includes(a.id) || undefined} onClick={() => toggle("addOns", a.id)} className="tile tile-row text-left">
                    <span className="tile-check" aria-hidden />
                    <span>
                      <span className="block font-medium">{a.label}</span>
                      <span className="block text-sm text-ink-muted">{a.hint}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="font-display text-display-m">When do you need it?</legend>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {deadlines.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    data-on={s.deadline === d.id || undefined}
                    onClick={() => {
                      set({ deadline: d.id });
                      setTimeout(() => go(5), 260);
                    }}
                    className="tile text-left"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="font-mono text-[12px] uppercase tracking-wider text-ink-muted">{d.hint}</span>
                    <span className="mt-5 block font-display text-title">{d.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 5 && (
            <div>
              <h2 className="font-display text-display-m">Last one. What&apos;s it about?</h2>
              <p className="mt-3 text-ink-muted">A sentence is plenty: the product or brand, and the feeling you&apos;re after.</p>
              <textarea
                value={s.about}
                onChange={(e) => set({ about: e.target.value })}
                rows={5}
                maxLength={600}
                placeholder="A new cold-brew coffee in a matte black can. We want it to feel premium and a little mysterious."
                className="field mt-8 w-full resize-none rounded-3xl border border-line bg-ground-deep/60 p-6 text-lead placeholder:text-ink-muted/60 focus:border-amber focus:outline-none"
              />
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="inline-flex h-12 items-center gap-2 px-2 font-medium text-ink-muted hover:text-ink disabled:invisible">
            <Arrow className="size-4 rotate-180" />
            Back
          </button>
          <button type="button" onClick={next} disabled={!canNext} className="btn btn-amber inline-flex h-13 items-center gap-2.5 rounded-full bg-amber px-7 font-medium text-on-amber disabled:cursor-not-allowed disabled:opacity-40">
            {step === STEPS.length - 1 ? "Show my estimate" : step === 2 || step === 3 ? "Continue" : "Next"}
            <Arrow />
          </button>
        </div>
      </div>

      {/* live brief */}
      <aside className="lg:col-span-4">
        <div className="live-brief sticky top-28 overflow-hidden rounded-3xl border border-line">
          <ShaderFrame scene={scene} className="aspect-[16/8]" />
          <div className="p-6">
            <p className="font-brand text-label uppercase text-ink-muted">Live estimate</p>
            {est && pricing.showPrices ? (
              <p className="mt-3 font-display text-heading">
                <CountUp value={est.low} format={(n) => money(Math.round(n / 10) * 10)} />
                <span className="mx-1.5 text-ink-muted">–</span>
                <CountUp value={est.high} format={(n) => money(Math.round(n / 10) * 10)} />
              </p>
            ) : (
              <p className="mt-3 font-display text-heading text-ink-muted">{est ? "Quote on request" : "Pick a format"}</p>
            )}
            {est && (
              <p className="mt-1 text-sm text-ink-muted">
                About <CountUp value={est.days} /> working days
              </p>
            )}
            <dl className="mt-5 divide-y divide-line border-t border-line">
              {lines.map(([k, v]) => (
                <div key={k} className="brief-line flex justify-between gap-6 py-2.5 text-[14px]">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
            {!est && <p className="mt-4 text-sm text-ink-muted">Your brief builds here as you answer.</p>}
          </div>
        </div>
      </aside>
    </div>
  );
}
