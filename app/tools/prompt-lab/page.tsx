import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { ToolHero } from "@/components/tool-hero";
import { PromptLab } from "@/components/tools/prompt-lab";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cinematic AI video prompt builder",
  description:
    "A free AI video prompt generator for Veo, Kling, Sora, Runway and Seedance. Pick shot size, lens, lighting and camera movement, see a live storyboard frame, and copy a prompt written for each model.",
  alternates: { canonical: "/tools/prompt-lab" },
};

export default function PromptLabPage() {
  return (
    <PageTransition>
      <ToolHero
        kicker="Prompt Lab"
        title="Direct the shot. We write the prompt."
        lead="Choose your shot like a director: size, lens, light and camera move. See it sketched live, then copy a prompt worded for the model you use."
        meta={["Veo · Kling · Sora · Runway · Seedance", "Free, no sign-up"]}
      />
      <Container className="pb-28 md:pb-36">
        <PromptLab />
      </Container>
    </PageTransition>
  );
}
