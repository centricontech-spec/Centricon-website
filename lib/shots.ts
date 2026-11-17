// The shot vocabulary shared by the storyboard frames, the Prompt Lab and the concept generator.
// Every option carries the words that go into a prompt, so the picture and the prompt never disagree.

export type Option = { id: string; label: string; hint: string; prompt: string };

export const shotSizes = [
  { id: "wide", label: "Wide", hint: "The whole scene", prompt: "wide establishing shot" },
  { id: "medium", label: "Medium", hint: "Subject in its space", prompt: "medium shot" },
  { id: "close", label: "Close-up", hint: "Fills the frame", prompt: "close-up" },
  { id: "macro", label: "Macro", hint: "Texture and detail", prompt: "extreme macro detail shot" },
  { id: "top", label: "Top-down", hint: "Straight from above", prompt: "overhead top-down shot" },
] as const satisfies readonly Option[];

export const subjects = [
  { id: "product", label: "Product", hint: "The hero object", prompt: "the product" },
  { id: "person", label: "Person", hint: "A face or figure", prompt: "a person" },
  { id: "hands", label: "Hands", hint: "Product in use", prompt: "hands holding the product" },
  { id: "place", label: "Place", hint: "A world, no hero", prompt: "the landscape" },
  { id: "title", label: "Title card", hint: "Words on screen", prompt: "a clean title card" },
] as const satisfies readonly Option[];

export const lights = [
  { id: "golden", label: "Golden hour", hint: "Warm, low sun", prompt: "golden hour sunlight, long warm shadows" },
  { id: "studio", label: "Studio", hint: "Soft, controlled", prompt: "soft studio key light on a dark seamless backdrop" },
  { id: "neon", label: "Neon night", hint: "Colour and glow", prompt: "neon signs at night, wet reflections, coloured rim light" },
  { id: "moody", label: "Low key", hint: "Dark, one source", prompt: "low-key lighting, a single hard light, deep shadows" },
  { id: "daylight", label: "Daylight", hint: "Bright and open", prompt: "bright overcast daylight, soft even light" },
] as const satisfies readonly Option[];

export const moves = [
  { id: "static", label: "Locked off", hint: "No movement", prompt: "locked-off static camera" },
  { id: "push", label: "Push in", hint: "Slowly closer", prompt: "slow dolly push-in" },
  { id: "orbit", label: "Orbit", hint: "Circle the subject", prompt: "smooth orbit around the subject" },
  { id: "pan", label: "Pan", hint: "Sweep sideways", prompt: "slow lateral tracking shot" },
  { id: "rise", label: "Crane up", hint: "Lift and reveal", prompt: "crane shot rising to reveal the scene" },
  { id: "handheld", label: "Handheld", hint: "Loose, human", prompt: "subtle handheld camera, natural movement" },
] as const satisfies readonly Option[];

export const lenses = [
  { id: "24", label: "24mm", hint: "Wide, immersive", prompt: "24mm lens, deep focus" },
  { id: "35", label: "35mm", hint: "Natural, cinematic", prompt: "35mm lens" },
  { id: "50", label: "50mm", hint: "How the eye sees", prompt: "50mm lens, shallow depth of field" },
  { id: "85", label: "85mm", hint: "Portrait, soft background", prompt: "85mm lens, creamy bokeh" },
  { id: "100", label: "100mm macro", hint: "Tiny details", prompt: "100mm macro lens, razor-thin focus" },
] as const satisfies readonly Option[];

export const looks = [
  { id: "film", label: "35mm film", hint: "Grain and halation", prompt: "shot on 35mm film, fine grain, gentle halation" },
  { id: "clean", label: "Clean commercial", hint: "Crisp and glossy", prompt: "high-end commercial look, crisp detail, rich contrast" },
  { id: "doc", label: "Documentary", hint: "Real and unpolished", prompt: "documentary realism, natural colour" },
  { id: "dream", label: "Dreamlike", hint: "Soft and surreal", prompt: "dreamlike atmosphere, soft diffusion, drifting haze" },
  { id: "bold", label: "Bold colour", hint: "Graphic and loud", prompt: "bold saturated colour blocking, graphic composition" },
] as const satisfies readonly Option[];

export const ratios = [
  { id: "16:9", label: "16:9", hint: "YouTube, web, TV" },
  { id: "9:16", label: "9:16", hint: "Reels, TikTok, Shorts" },
  { id: "1:1", label: "1:1", hint: "Feed posts" },
] as const;

export type SizeId = (typeof shotSizes)[number]["id"];
export type SubjectId = (typeof subjects)[number]["id"];
export type LightId = (typeof lights)[number]["id"];
export type MoveId = (typeof moves)[number]["id"];
export type LensId = (typeof lenses)[number]["id"];
export type LookId = (typeof looks)[number]["id"];
export type RatioId = (typeof ratios)[number]["id"];

/** What a storyboard frame needs to draw itself. */
export type Shot = {
  size: SizeId;
  subject: SubjectId;
  light: LightId;
  move: MoveId;
};

export const pick = <T extends { id: string }>(list: readonly T[], id: string): T =>
  list.find((o) => o.id === id) ?? list[0];

/* ------------------------------------------------------------------------------------------
   Prompt writing
   ------------------------------------------------------------------------------------------ */

export type PromptSpec = Shot & {
  /** What is in the shot, in the visitor's words: "a matte black perfume bottle". */
  what: string;
  /** What happens: "mist rolls past as the cap lifts". Optional. */
  action?: string;
  /** Where: "on a wet basalt rock at the edge of the sea". Optional. */
  where?: string;
  lens: LensId;
  look: LookId;
  ratio: RatioId;
  seconds: number;
};

export const models = [
  { id: "veo", label: "Veo", note: "Plain sentences, sound described at the end." },
  { id: "kling", label: "Kling", note: "Subject first, then camera. Separate negative prompt." },
  { id: "sora", label: "Sora", note: "A short scene description, shot by shot." },
  { id: "runway", label: "Runway", note: "Camera move first, kept short." },
  { id: "seedance", label: "Seedance", note: "Subject, action, camera, style — in that order." },
] as const;
export type ModelId = (typeof models)[number]["id"];

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const clean = (s: string | undefined) => (s ?? "").trim().replace(/\s+/g, " ").replace(/[.\s]+$/, "");

const NEGATIVE = "blurry, low resolution, warped text, extra fingers, distorted product shape, watermark, logo artifacts, flicker";

/** One spec in, one prompt out — worded the way each model family tends to respond to best. */
export function writePrompt(spec: PromptSpec, model: ModelId): { prompt: string; negative?: string } {
  const size = pick(shotSizes, spec.size).prompt;
  const light = pick(lights, spec.light).prompt;
  const move = pick(moves, spec.move).prompt;
  const lens = pick(lenses, spec.lens).prompt;
  const look = pick(looks, spec.look).prompt;
  const what = clean(spec.what) || pick(subjects, spec.subject).prompt;
  const action = clean(spec.action);
  const where = clean(spec.where);
  const place = where ? ` ${where}` : "";
  const does = action ? `, ${action}` : "";

  switch (model) {
    case "veo":
      return {
        prompt: `${cap(size)} of ${what}${place}${does}. ${cap(move)}, ${lens}. ${cap(light)}. ${cap(look)}. ${spec.ratio}, ${spec.seconds} seconds. Audio: subtle natural ambience, no dialogue, no music.`,
      };
    case "kling":
      return {
        prompt: `${cap(what)}${place}${does}. ${cap(size)}, ${move}, ${lens}. ${cap(light)}. ${cap(look)}. Photorealistic, physically accurate motion, ${spec.ratio}.`,
        negative: NEGATIVE,
      };
    case "sora":
      return {
        prompt: `A ${spec.seconds}-second ${spec.ratio} shot. ${cap(size)}: ${what}${place}${does}. The camera: ${move}, ${lens}. Lighting: ${light}. Look: ${look}. One continuous take, no cuts, no on-screen text.`,
      };
    case "runway":
      return {
        prompt: `${cap(move)}: ${size} of ${what}${place}${does}. ${cap(light)}, ${lens}, ${look}.`,
      };
    case "seedance":
      return {
        prompt: `Subject: ${what}${place}. Action: ${action || "the scene holds, with slight natural movement"}. Camera: ${size}, ${move}, ${lens}. Style: ${light}; ${look}. ${spec.ratio}, ${spec.seconds}s.`,
      };
  }
}
