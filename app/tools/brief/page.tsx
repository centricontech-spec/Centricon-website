import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { BriefBuilder } from "@/components/tools/brief-builder";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "AI video cost estimator",
  description:
    "How much does an AI video cost? Answer six quick questions and get an instant price range, a timeline and a recommended format for your brand film, product ad, social series or AI avatar video.",
  alternates: { canonical: "/tools/brief" },
};

export default function BriefPage() {
  return (
    <PageTransition>
      <ToolHero
        kicker="Video Brief Builder"
        title="What would your AI video cost?"
        lead="Six quick questions. You get a realistic price range, a timeline and the format we'd recommend, and a brief you can keep."
        meta={["2 minutes", "Instant estimate", "No obligation"]}
      />
      <Container className="pb-28 md:pb-36">
        <BriefBuilder />
      </Container>
    </PageTransition>
  );
}
