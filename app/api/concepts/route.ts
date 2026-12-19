import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import {
  categories,
  goalsList,
  inputMeta,
  localConcepts,
  platformsList,
  tidyProduct,
  tones,
  type ConceptInput,
  type ConceptResult,
} from "@/lib/concepts";
import { lenses, lights, moves, shotSizes, subjects } from "@/lib/shots";

/*
  Writes three ad concepts for the Concept and Storyboard Generator.

  With ANTHROPIC_API_KEY set in your hosting environment, Claude writes concepts tailored to the
  brief. Without it — or if the call fails, is refused, or the daily cap is reached — the built-in
  idea engine in lib/concepts.ts answers instead, so the tool always works and never costs more
  than you allow.

    ANTHROPIC_API_KEY     your key from console.anthropic.com
    CONCEPTS_DAILY_CAP    optional, AI runs per day across the whole site (default 150)
*/

const ids = <T extends { id: string }>(list: readonly T[]) => list.map((o) => o.id) as [string, ...string[]];

const ShotSchema = z.object({
  size: z.enum(ids(shotSizes)),
  subject: z.enum(ids(subjects)),
  light: z.enum(ids(lights)),
  move: z.enum(ids(moves)),
  lens: z.enum(ids(lenses)),
  seconds: z.number().int(),
  beat: z.string(),
  what: z.string(),
  action: z.string(),
  where: z.string(),
});

const ConceptSchema = z.object({
  title: z.string(),
  hook: z.string(),
  logline: z.string(),
  why: z.string(),
  shots: z.array(ShotSchema),
  sound: z.string(),
  endline: z.string(),
});

const OutputSchema = z.object({ concepts: z.array(ConceptSchema) });

const SYSTEM = `You are the creative director of Centricon, a studio that writes, directs and generates short-form video ads with AI, then edits, grades and scores them like a production house.

A prospective client has described their product. Write three genuinely different ad concepts for it. Each one is a pitch they could forward to their boss, so it has to be specific to their product and easy to picture.

For each concept:
- title: two to four words.
- hook: one sentence a marketer could say out loud in a meeting.
- logline: two sentences describing what the viewer sees.
- why: one or two sentences on why this idea fits their goal and platform.
- shots: four or five shots. The last is always the end card (subject "title", size "medium", move "static", empty what/action/where). Each shot's seconds is 2 to 4, and the shots add up to 12 to 18 seconds.
  - beat: what we see, in one short plain sentence.
  - what / action / where: the pieces of a text-to-video prompt. "what" names the product concretely using the client's own description; "action" is the movement in the shot; "where" is the setting. Write them as fragments, not sentences.
  - size, subject, light, move, lens: pick from the allowed values. Vary them across the shots so the sequence has rhythm.
- sound: one sentence on music and sound design.
- endline: a short closing line that includes the brand name.

Keep everything achievable with current AI video tools: no on-screen text except the end card, no dialogue, no real celebrities, no other brands' logos. Plain, vivid English. No hashtags, no emoji.`;

const DAILY_CAP = Number(process.env.CONCEPTS_DAILY_CAP ?? 150);
const PER_IP = 5; // AI runs per visitor per hour; more than that gets the built-in engine
let day = "";
let usedToday = 0;
const perIp = new Map<string, number[]>();

function allowAi(ip: string) {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    usedToday = 0;
    perIp.clear();
  }
  if (usedToday >= DAILY_CAP) return false;
  const now = Date.now();
  const recent = (perIp.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= PER_IP) return false;
  recent.push(now);
  perIp.set(ip, recent);
  usedToday++;
  return true;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = <T extends { id: string }>(list: readonly T[], v: unknown, fallback: T["id"]) =>
  (list.some((o) => o.id === v) ? v : fallback) as T["id"];

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  const input: ConceptInput = {
    brand: str(body.brand, 40),
    product: str(body.product, 200),
    category: oneOf(categories, body.category, "other"),
    tone: oneOf(tones, body.tone, "premium"),
    goal: oneOf(goalsList, body.goal, "launch"),
    platform: oneOf(platformsList, body.platform, "social"),
  };
  if (tidyProduct(input.product).length < 3) {
    return Response.json({ error: "Describe your product in a few words." }, { status: 422 });
  }

  const fallback = localConcepts(input);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!process.env.ANTHROPIC_API_KEY || !allowAi(ip)) return Response.json(fallback);

  const { tone, category, platform } = inputMeta(input);
  const brief = [
    `Brand: ${input.brand || "(not given)"}`,
    `Product: ${tidyProduct(input.product)}`,
    `Category: ${category.label}`,
    `Tone: ${tone.label}`,
    `Goal: ${goalsList.find((g) => g.id === input.goal)?.label}`,
    `Main platform: ${platform.label} (${platform.ratio})`,
  ].join("\n");

  try {
    const client = new Anthropic({ timeout: 45_000, maxRetries: 1 });
    const response = await client.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 8000,
      output_config: { effort: "low", format: zodOutputFormat(OutputSchema) },
      system: SYSTEM,
      messages: [{ role: "user", content: `The client's brief:\n${brief}\n\nWrite the three concepts.` }],
    });

    if (response.stop_reason === "refusal" || !response.parsed_output) return Response.json(fallback);

    const concepts = response.parsed_output.concepts
      .filter((c) => c.shots.length >= 3)
      .slice(0, 3)
      .map((c, i) => ({
        ...c,
        id: `ai-${i}`,
        shots: c.shots.slice(0, 6).map((s) => ({ ...s, seconds: Math.min(6, Math.max(1, s.seconds)) })),
      }));
    if (concepts.length < 3) return Response.json(fallback);

    const result: ConceptResult = { ...fallback, concepts: concepts as ConceptResult["concepts"], engine: "ai" };
    return Response.json(result);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) console.warn("[concepts] rate limited, using built-in engine");
    else if (error instanceof Anthropic.APIError) console.warn(`[concepts] API error ${error.status}, using built-in engine`);
    else console.warn("[concepts] failed, using built-in engine");
    return Response.json(fallback);
  }
}
