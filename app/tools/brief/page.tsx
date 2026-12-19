import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { BriefBuilder } from "@/components/tools/brief-builder";
import { ToolExplainer } from "@/components/tool-explainer";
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
      <Container className="pb-16">
        <BriefBuilder />
      </Container>
      <ToolExplainer
        title="How the cost estimator works"
        steps={[
          "Pick the format: a brand film, product ad, social series, AI avatar video or another kind of video.",
          "Tell us the size of the job, where the video will run and any extras you need.",
          "Choose your deadline and add a few details about your brand.",
          "Get an instant price range, a timeline and the format we'd recommend, plus a brief you can keep or send to us.",
        ]}
        faqs={[
          { q: "How much does an AI video cost?", a: "It depends on the format, length, where it runs and how fast you need it. This tool gives you a range for your exact project in about two minutes." },
          { q: "Is the estimate a quote?", a: "No. It's a starting range to plan with, and there's no obligation. Send us the brief and we'll confirm the price for your project." },
          { q: "Do I need to sign up?", a: "No. The tool is free and you can use it without an account." },
        ]}
      />
    </PageTransition>
  );
}
