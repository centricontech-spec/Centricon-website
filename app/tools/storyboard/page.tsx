import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { StoryboardGenerator } from "@/components/tools/storyboard-generator";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "AI ad concept and storyboard generator",
  description:
    "Describe your product and get three video ad concepts, each with a hook, a shot list, storyboard frames and ready-to-use prompts for Veo, Kling, Sora, Runway and Seedance.",
  alternates: { canonical: "/tools/storyboard" },
};

export default function StoryboardPage() {
  return (
    <PageTransition>
      <ToolHero
        kicker="Concept and Storyboard Generator"
        title="See your ad before anyone films it."
        lead="Tell us about your product. Get three ad concepts, each with a storyboard, a shot list and the prompts to make it."
        meta={["About a minute", "Three concepts", "Prompts for five video models"]}
      />
      <Container className="pb-28 md:pb-36">
        <StoryboardGenerator />
      </Container>
    </PageTransition>
  );
}
