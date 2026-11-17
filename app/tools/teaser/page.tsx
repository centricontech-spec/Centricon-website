import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { TeaserForm } from "@/components/tools/teaser-form";
import { Container } from "@/components/ui";
import { teaser } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free AI product video teaser",
  description: `Send one product photo and our team turns it into a free ${teaser.clipSeconds}-second AI video clip. ${teaser.perWeek} brands a week.`,
  alternates: { canonical: "/tools/teaser" },
};

const steps = [
  { n: "01", t: "Send a photo", d: "One clear shot of your product. A phone photo is fine." },
  { n: "02", t: "We direct it", d: "Our team picks a scene, generates it, and edits, grades and scores the clip." },
  { n: "03", t: "You get the clip", d: `A ${teaser.clipSeconds}-second teaser within ${teaser.turnaround}, yours to post.` },
];

export default function TeaserPage() {
  return (
    <PageTransition>
      <ToolHero
        kicker="Free Product Teaser"
        title="Your product, on film. Free."
        lead={`Send one product photo and our team turns it into a ${teaser.clipSeconds}-second AI clip, made by hand, not by a one-click app.`}
        meta={[`${teaser.perWeek} brands a week`, `Back in ${teaser.turnaround}`, "Yours to post"]}
      />
      <Container className="pb-16">
        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} data-reveal="up" style={{ "--i": i } as React.CSSProperties} className="bg-ground p-6 md:p-8">
              <span className="font-mono text-[12px] text-amber-text">{s.n}</span>
              <h2 className="mt-4 font-display text-title">{s.t}</h2>
              <p className="mt-2 text-ink-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Container>
      <Container className="pb-28 md:pb-36">
        <TeaserForm />
        <p className="mt-10 max-w-2xl text-sm text-ink-muted">
          We pick the products we can do justice to each week, so not every request gets a clip. Everyone who applies hears back. We never use your
          photo for anything other than your teaser.
        </p>
      </Container>
    </PageTransition>
  );
}
