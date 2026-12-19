"use client";

import { useState } from "react";
import { LeadCapture } from "@/components/lead-capture";

const kinds = ["Brand film", "Product ad", "Social content", "AI avatar", "Music visual", "Localisation", "Software / AI agent", "Not sure yet"];
const budgets = ["Under $1k", "$1k to $3k", "$3k to $10k", "$10k+", "Not sure"];
const whens = ["This month", "Next 1 to 3 months", "Just exploring"];

export function ContactForm() {
  const [kind, setKind] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [when, setWhen] = useState("");
  const [message, setMessage] = useState("");

  const toggle = (k: string) => setKind((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));

  return (
    <LeadCapture
      source="contact"
      company
      cta="Send enquiry"
      validate={() => (message.trim().length < 10 ? "Tell us a little about the project (a sentence or two is fine)." : undefined)}
      summary={() =>
        [
          "ENQUIRY",
          kind.length ? `Looking for: ${kind.join(", ")}` : "",
          budget && `Budget: ${budget}`,
          when && `Timing: ${when}`,
          "",
          message.trim(),
        ]
          .filter((l) => l !== undefined)
          .join("\n")
          .replace(/^\n+/, "")
      }
      doneTitle="Thanks. Your enquiry is with us."
    >
      <fieldset>
        <legend className="font-brand text-label uppercase text-ink-muted">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <button key={k} type="button" className="chip" data-on={kind.includes(k) || undefined} onClick={() => toggle(k)}>
              {k}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-7 grid gap-7 sm:grid-cols-2">
        <fieldset>
          <legend className="font-brand text-label uppercase text-ink-muted">Budget</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {budgets.map((b) => (
              <button key={b} type="button" className="chip" data-on={budget === b || undefined} onClick={() => setBudget(budget === b ? "" : b)}>
                {b}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-brand text-label uppercase text-ink-muted">When</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {whens.map((w) => (
              <button key={w} type="button" className="chip" data-on={when === w || undefined} onClick={() => setWhen(when === w ? "" : w)}>
                {w}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <label className="mt-7 block">
        <span className="font-brand text-label uppercase text-ink-muted">About the project</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          maxLength={2000}
          placeholder="What it's for, who will watch it, where it will run, and any links you like the look of."
          className="field mt-3 w-full resize-none rounded-2xl border border-line bg-ground-deep/60 p-5 text-base placeholder:text-ink-muted/70 focus:border-amber focus:outline-none"
        />
      </label>
      <div className="h-3" />
    </LeadCapture>
  );
}
