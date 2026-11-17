"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Arrow } from "@/components/ui";
import { isReach, leadMessage, mailLink, sendLead, whatsappLink } from "@/lib/lead";
import { contact } from "@/lib/site";
import { track } from "@/lib/track";

type Props = {
  /** Which tool this is, for your inbox and analytics. */
  source: string;
  /** The plain-text summary to send — a string, or a function called at submit time. */
  summary: string | (() => string);
  cta: string;
  /** Shown above the fields. */
  children?: ReactNode;
  /** Ask for a company / brand name too. */
  company?: boolean;
  /** Extra fields rendered between the standard ones and the button. */
  extra?: ReactNode;
  /** A product photo to send along (data URL). */
  photo?: string;
  /** Checked before sending; return an error message to stop. */
  validate?: () => string | undefined;
  /** Called once the lead is sent or handed off. */
  onDone?: (result: "delivered" | "handoff") => void;
  /** Headline of the thank-you state. */
  doneTitle?: string;
  doneLine?: string;
  className?: string;
};

export const fieldClass =
  "field h-13 w-full rounded-2xl border border-line bg-ground-deep/60 px-5 text-base text-ink placeholder:text-ink-muted/70 transition-colors duration-200 hover:border-line-strong focus:border-amber focus:outline-none";

/**
 * Name + email-or-WhatsApp, then send. Used by every tool and the contact page.
 * If the site has nowhere to deliver leads yet, it ends on a one-tap WhatsApp / email handoff
 * with the whole message pre-written, so the lead still arrives.
 */
export function LeadCapture({
  source,
  summary,
  cta,
  children,
  company = false,
  extra,
  photo,
  validate,
  onDone,
  doneTitle = "Got it. We'll be in touch.",
  doneLine = contact.response,
  className = "",
}: Props) {
  const [name, setName] = useState("");
  const [reach, setReach] = useState("");
  const [brand, setBrand] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "delivered" | "handoff">("idle");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (!name.trim()) return setError("Tell us your name.");
    if (!isReach(reach)) return setError("Add an email address or a WhatsApp number we can reply to.");
    const problem = validate?.();
    if (problem) return setError(problem);
    setError("");
    setState("sending");
    const text = typeof summary === "function" ? summary() : summary;
    const lead = { source, name: name.trim(), reach: reach.trim(), company: brand.trim() || undefined, summary: text };
    setSent(leadMessage(lead));
    const result = await sendLead({ ...lead, website2: trap, photo });
    setState(result);
    onDone?.(result);
  }

  if (state === "delivered" || state === "handoff") {
    const handoff = state === "handoff";
    return (
      <div className={`lead-done ${className}`} role="status">
        <span aria-hidden className="lead-check">
          <svg viewBox="0 0 48 48" className="size-12">
            <circle cx="24" cy="24" r="21" fill="none" stroke="var(--amber)" strokeWidth="2" pathLength={1} className="lead-check-ring" />
            <path d="M15 24.5l6.5 6.5L34 18" fill="none" stroke="var(--amber)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="lead-check-tick" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-title">{handoff ? "One tap left: send it to us." : doneTitle}</h3>
        <p className="mt-2 max-w-md text-ink-muted">
          {handoff
            ? `Your message is written and ready. Tap WhatsApp or email and press send, and it lands with our team.${photo ? " Attach your product photo there too." : ""}`
            : `${doneLine} Want a faster answer? Send it on WhatsApp too.`}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink(sent)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { source })}
            className={`btn inline-flex h-12 items-center gap-2.5 rounded-full px-6 font-medium ${handoff ? "bg-amber text-on-amber" : "border border-line-strong hover:border-ink"}`}
          >
            Send on WhatsApp
            <Arrow />
          </a>
          <a
            href={mailLink(`New enquiry from ${name.trim()}`, sent)}
            className="btn inline-flex h-12 items-center gap-2.5 rounded-full border border-line-strong px-6 font-medium hover:border-ink"
          >
            Send by email
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={className}>
      {children}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input className={fieldClass} placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="sr-only">Email or WhatsApp number</span>
          <input className={fieldClass} placeholder="Email or WhatsApp number" autoComplete="email" inputMode="email" value={reach} onChange={(e) => setReach(e.target.value)} />
        </label>
        {company && (
          <label className="block sm:col-span-2">
            <span className="sr-only">Brand or company</span>
            <input className={fieldClass} placeholder="Brand or company" autoComplete="organization" value={brand} onChange={(e) => setBrand(e.target.value)} />
          </label>
        )}
        {/* Hidden from people; bots fill it in and get ignored. */}
        <input tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" name="website2" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      {extra}
      {error && (
        <p role="alert" className="mt-3 text-sm text-amber-text">
          {error}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={state === "sending"} className="btn btn-amber inline-flex h-13 items-center gap-2.5 rounded-full bg-amber px-7 font-medium text-on-amber disabled:opacity-60">
          {state === "sending" ? "Sending…" : cta}
          <Arrow />
        </button>
        <p className="text-sm text-ink-muted">No spam. We only use this to reply to you.</p>
      </div>
    </form>
  );
}
