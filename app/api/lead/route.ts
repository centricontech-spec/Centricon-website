import { contact } from "@/lib/site";

/*
  Receives every lead from the site's forms and tools, and passes it on.

  Set either (or both) in your hosting environment variables:
    LEAD_WEBHOOK_URL   Any URL that accepts a JSON POST: a Google Sheets Apps Script, Zapier,
                       Make, n8n, Slack workflow, your CRM…
    RESEND_API_KEY     A key from resend.com — each lead is emailed to LEAD_EMAIL_TO
                       (defaults to the studio address in lib/site.ts).
    LEAD_EMAIL_FROM    Optional sender, e.g. "Centricon <leads@yourdomain.com>".

  With neither set, the endpoint answers { delivered: false } and the form shows the visitor a
  one-tap WhatsApp / email button, so nothing is lost while you set this up.
*/

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Bots fill every field, including the hidden one. Pretend it worked.
  if (text(body.website2, 200)) return Response.json({ ok: true, delivered: true });

  const lead = {
    source: text(body.source, 40) || "site",
    name: text(body.name, 120),
    reach: text(body.reach, 160),
    company: text(body.company, 160),
    summary: text(body.summary, 6000),
  };
  if (!lead.name || !lead.reach) {
    return Response.json({ ok: false, error: "Name and a way to reach you are required." }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many requests." }, { status: 429 });

  // An optional product photo (data URL, resized in the browser to well under 1 MB).
  const photoRaw = text(body.photo, 1_500_000);
  const photo = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photoRaw) ? photoRaw : "";

  const record = { ...lead, hasPhoto: Boolean(photo), receivedAt: new Date().toISOString(), page: text(request.headers.get("referer"), 300) };
  const jobs: Promise<boolean>[] = [];

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    jobs.push(
      fetch(webhook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...record, photo: photo || undefined }) })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.reach);
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${resendKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_EMAIL_FROM || "Centricon site <onboarding@resend.dev>",
          to: [process.env.LEAD_EMAIL_TO || contact.email],
          ...(isEmail ? { reply_to: lead.reach } : {}),
          ...(photo
            ? { attachments: [{ filename: `product.${photo.slice(11, photo.indexOf(";")).replace("jpeg", "jpg")}`, content: photo.split(",")[1] }] }
            : {}),
          subject: `New lead (${lead.source}): ${lead.name}${lead.company ? `, ${lead.company}` : ""}`,
          text: [
            `Name: ${lead.name}`,
            `Reach: ${lead.reach}`,
            ...(lead.company ? [`Company: ${lead.company}`] : []),
            `From: ${record.page || lead.source}`,
            "",
            lead.summary,
          ].join("\n"),
        }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }

  if (jobs.length === 0) {
    console.info("[lead] received but no LEAD_WEBHOOK_URL or RESEND_API_KEY is set:", record.source, record.name);
    return Response.json({ ok: true, delivered: false });
  }

  const results = await Promise.all(jobs);
  return Response.json({ ok: true, delivered: results.some(Boolean) });
}
