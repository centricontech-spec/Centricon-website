import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { ButtonLink, Container } from "@/components/ui";
import { WorkMedia } from "@/components/work-reel";
import { contact, work } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI brand films and product ads: our work",
  description: "AI brand films, product ads, social series, avatar videos, music visuals and localised ads, made by Centricon in Karachi.",
  alternates: { canonical: "/work" },
};

const pad = (n: number) => String(n).padStart(2, "0");
const spans = { wide: "md:col-span-2", tall: "md:row-span-2", normal: "" } as const;

export default function WorkPage() {
  const hasReal = work.some((w) => !w.placeholder);
  return (
    <PageTransition>
      <ToolHero
        kicker="Work"
        title="The work is the pitch."
        lead={
          hasReal
            ? "A selection of recent films, ads and visuals. Ask for the full reel on a call."
            : "We're adding recent client pieces here. Until then, here's every format we make, and we'll share the full reel on a call."
        }
      />
      <Container className="pb-24">
        <div className="grid auto-rows-[minmax(280px,34vw)] gap-4 md:grid-cols-3 md:auto-rows-[minmax(260px,22vw)]">
          {work.map((w, i) => (
            <article
              key={w.slug}
              data-reveal="up"
              style={{ "--i": i % 3 } as React.CSSProperties}
              className={`work-card group relative overflow-hidden rounded-[24px] border border-line ${spans[w.span ?? "normal"]}`}
            >
              <div className="reel-media absolute inset-0">
                <WorkMedia item={w} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
              {w.placeholder && (
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/80 backdrop-blur">
                  Format
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="font-mono text-[12px] uppercase tracking-wider text-ink/70">
                  {pad(i + 1)} · {w.kind}
                  {!w.placeholder && ` · ${w.client}`}
                </p>
                <h2 className="mt-2 font-display text-title">{w.title}</h2>
                <p className="mt-2 max-w-md text-[15px] text-ink/75">{w.line}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
      <Container className="pb-28 md:pb-36">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[28px] border border-line p-8 md:p-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-heading">Want to see something in your category?</h2>
            <p className="mt-3 text-ink-muted">Tell us what you sell and we&apos;ll send the most relevant pieces. Or get a free teaser of your own product.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/tools/teaser">Get a free teaser</ButtonLink>
            <ButtonLink href={contact.whatsappHref} variant="outline">
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>
    </PageTransition>
  );
}
