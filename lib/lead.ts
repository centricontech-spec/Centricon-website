import { contact } from "@/lib/site";
import { track } from "@/lib/track";

export type Lead = {
  /** Which tool or form it came from: "brief", "storyboard", "prompt-lab", "teaser", "contact". */
  source: string;
  name: string;
  /** Email address or phone / WhatsApp number. */
  reach: string;
  company?: string;
  /** Plain-text summary of what they built or asked for. This is what lands in your inbox. */
  summary: string;
  /** Hidden field real visitors never fill in. */
  website2?: string;
  /** An image as a data URL (the teaser's product photo), already resized in the browser. */
  photo?: string;
};

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/\D/g, "").length >= 7 && /^[+\d][\d\s().-]+$/.test(v.trim());
export const isReach = (v: string) => isEmail(v) || isPhone(v);

/** A WhatsApp chat with the studio, with the message already typed. */
export const whatsappLink = (text: string) => `${contact.whatsappHref}?text=${encodeURIComponent(text.slice(0, 1800))}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1800))}`;

/** The message a visitor sends on WhatsApp or email: who they are, then what they built. */
export const leadMessage = (lead: Pick<Lead, "name" | "company" | "reach" | "summary">) =>
  [`Hi Centricon, I'm ${lead.name}${lead.company ? ` from ${lead.company}` : ""}.`, "", lead.summary, "", `Reach me at: ${lead.reach}`].join("\n");

/**
 * Sends a lead to /api/lead.
 * "delivered" — it reached your inbox or webhook.
 * "handoff"   — nothing is configured to receive it (or the request failed), so the form shows
 *               the visitor a one-tap WhatsApp / email button instead. No lead is silently lost.
 */
export async function sendLead(lead: Lead): Promise<"delivered" | "handoff"> {
  track("lead_submit", { source: lead.source });
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
    });
    const data = (await res.json().catch(() => null)) as { delivered?: boolean } | null;
    if (res.ok && data?.delivered) {
      track("lead_delivered", { source: lead.source });
      return "delivered";
    }
  } catch {
    // fall through to the handoff
  }
  track("lead_handoff", { source: lead.source });
  return "handoff";
}
