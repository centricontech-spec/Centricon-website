import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageTransition } from "@/components/page-transition";
import { ToolCards } from "@/components/tool-cards";
import { Arrow, Container, SectionIntro, Tag } from "@/components/ui";
import { SplitWords } from "@/components/split-words";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact our Karachi AI video studio",
  description: "Start a project with Centricon. Send an enquiry, or reach us on WhatsApp, email or phone. We reply within 24 hours on weekdays.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "WhatsApp", value: contact.phoneDisplay, href: contact.whatsappHref, note: "Fastest" },
  { label: "Projects", value: contact.email, href: `mailto:${contact.email}` },
  { label: "General", value: contact.infoEmail, href: `mailto:${contact.infoEmail}` },
  { label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref },
  { label: "LinkedIn", value: "centricon-tech", href: contact.linkedin },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <Container className="pb-14 pt-40 md:pb-20 md:pt-48">
        <div data-reveal="up">
          <Tag marker>Start a project</Tag>
        </div>
        <h1 data-reveal="rise" className="mt-8 max-w-5xl text-balance font-display text-display-l">
          <SplitWords text="Tell us about your project." />
        </h1>
        <p data-reveal="up" style={{ "--i": 3 } as React.CSSProperties} className="mt-8 max-w-xl text-lead text-ink-muted">
          {contact.response}
        </p>
      </Container>

      <section className="border-t border-line">
        <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="up" className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="lg:col-span-5">
            <p className="font-brand text-label uppercase text-ink-muted">Or reach us directly</p>
            <ul className="mt-5 border-t border-line">
              {channels.map((c, i) => (
                <li key={c.label} data-reveal="up" style={{ "--i": i } as React.CSSProperties}>
                  <a href={c.href} className="group flex items-center justify-between gap-4 border-b border-line py-6">
                    <span>
                      <span className="flex items-center gap-2 font-brand text-label uppercase text-ink-muted">
                        {c.label}
                        {c.note && <span className="rounded-full bg-amber/15 px-2 py-0.5 text-amber-text">{c.note}</span>}
                      </span>
                      <span className="mt-2 block break-all font-display text-title transition-transform duration-300 ease-brand group-hover:translate-x-2">{c.value}</span>
                    </span>
                    <Arrow className="size-5 shrink-0 text-ink-muted transition group-hover:text-amber" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <section className="bg-ground-deep">
        <Container className="py-24 md:py-32">
          <SectionIntro tag="Not ready to talk yet?" title="Start with a free tool." motion="rise" />
          <div className="mt-12">
            <ToolCards compact />
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
