import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { StoryboardGenerator } from "@/components/tools/storyboard-generator";
import { ToolExplainer } from "@/components/tool-explainer";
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
      <Container className="pb-16">
        <StoryboardGenerator />
      </Container>
      <ToolExplainer
        title="How the storyboard generator works"
        steps={[
          "Describe your product and who it's for.",
          "Get three different video ad concepts, each with its own hook.",
          "Each concept comes with a shot list and storyboard frames, so you can see the ad before anyone makes it.",
          "Copy ready-made prompts for Veo, Kling, Sora, Runway and Seedance, or send the concept to us to produce.",
        ]}
        faqs={[
          { q: "What do I get?", a: "Three ad concepts for your product. Each has a hook, a shot list, storyboard frames and prompts for five AI video models." },
          { q: "How long does it take?", a: "About a minute." },
          { q: "Can Centricon make the ad for me?", a: "Yes. Pick the concept you like and send it to us, and our team will produce it." },
        ]}
      />
    </PageTransition>
  );
}
