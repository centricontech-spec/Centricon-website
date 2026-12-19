import { Container } from "@/components/ui";

type Faq = { q: string; a: string };

// Plain-text "how it works" and FAQ block under each interactive tool, so the
// page explains itself in the HTML that search engines and AI crawlers read.
export function ToolExplainer({ title, steps, faqs }: { title: string; steps: string[]; faqs: Faq[] }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Container className="pb-28 md:pb-36">
      <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="font-display text-title">{title}</h2>
          <ol className="mt-6 space-y-4 text-ink-muted">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-mono text-[12px] text-amber-text">{String(i + 1).padStart(2, "0")}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="font-display text-title">Questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-medium">{f.q}</dt>
                <dd className="mt-1 text-ink-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </Container>
  );
}
