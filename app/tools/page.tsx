import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolCards } from "@/components/tool-cards";
import { ToolHero } from "@/components/tool-hero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free AI video tools",
  description:
    "Free tools from an AI video studio: an instant video cost estimate, an ad concept and storyboard generator, a cinematic prompt builder for Veo, Kling, Sora and Runway, and a free product teaser.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <PageTransition>
      <ToolHero
        kicker="Free tools"
        title="Plan your AI video before you spend a thing."
        lead="Four tools we built for our own production, opened up for you. Price a project, see ideas storyboarded, write better prompts, or get a free clip of your product."
        meta={["No sign-up to try", "Made by working AI filmmakers", "Free"]}
      />
      <Container className="pb-28 md:pb-36">
        <ToolCards />
      </Container>
    </PageTransition>
  );
}
