import type { ProductShape } from "@/components/story-frame";
import type { LensId, LightId, LookId, MoveId, RatioId, SizeId, SubjectId } from "@/lib/shots";

/* ------------------------------------------------------------------------------------------
   What the visitor tells us
   ------------------------------------------------------------------------------------------ */

export const categories = [
  { id: "beauty", label: "Beauty and skincare", shape: "bottle" },
  { id: "drink", label: "Food and drink", shape: "can" },
  { id: "fashion", label: "Fashion and footwear", shape: "shoe" },
  { id: "tech", label: "Tech and gadgets", shape: "phone" },
  { id: "home", label: "Home and lifestyle", shape: "jar" },
  { id: "bags", label: "Bags and accessories", shape: "bag" },
  { id: "other", label: "Something else", shape: "box" },
] as const satisfies readonly { id: string; label: string; shape: ProductShape }[];

export const tones = [
  { id: "premium", label: "Premium", light: "studio", look: "clean" },
  { id: "playful", label: "Playful", light: "daylight", look: "bold" },
  { id: "bold", label: "Bold", light: "neon", look: "bold" },
  { id: "calm", label: "Calm", light: "golden", look: "film" },
  { id: "mysterious", label: "Mysterious", light: "moody", look: "dream" },
] as const satisfies readonly { id: string; label: string; light: LightId; look: LookId }[];

export const goalsList = [
  { id: "launch", label: "Launch something new" },
  { id: "sell", label: "Sell more of it" },
  { id: "aware", label: "Get the brand noticed" },
] as const;

export const platformsList = [
  { id: "social", label: "Reels, TikTok, Shorts", ratio: "9:16" },
  { id: "web", label: "YouTube and website", ratio: "16:9" },
  { id: "feed", label: "Feed posts and ads", ratio: "1:1" },
] as const satisfies readonly { id: string; label: string; ratio: RatioId }[];

export type CategoryId = (typeof categories)[number]["id"];
export type ToneId = (typeof tones)[number]["id"];
export type GoalId = (typeof goalsList)[number]["id"];
export type PlatformId = (typeof platformsList)[number]["id"];

export type ConceptInput = {
  brand: string;
  product: string;
  category: CategoryId;
  tone: ToneId;
  goal: GoalId;
  platform: PlatformId;
};

/* ------------------------------------------------------------------------------------------
   What comes back
   ------------------------------------------------------------------------------------------ */

export type ConceptShot = {
  size: SizeId;
  subject: SubjectId;
  light: LightId;
  move: MoveId;
  lens: LensId;
  seconds: number;
  /** What we see, written for a person. */
  beat: string;
  /** The pieces a prompt is assembled from. */
  what: string;
  action: string;
  where: string;
};

export type Concept = {
  id: string;
  title: string;
  /** One line a marketer could say out loud in a meeting. */
  hook: string;
  logline: string;
  /** Why this idea suits this brief. */
  why: string;
  shots: ConceptShot[];
  sound: string;
  endline: string;
};

export type ConceptResult = {
  concepts: Concept[];
  ratio: RatioId;
  look: LookId;
  shape: ProductShape;
  /** "ai" when a language model wrote them, "studio" when the built-in idea engine did. */
  engine: "ai" | "studio";
};

/* ------------------------------------------------------------------------------------------
   The built-in idea engine: eight ad structures the studio actually uses, filled in from the brief.
   It needs no API key and costs nothing to run, so the tool works from day one.
   ------------------------------------------------------------------------------------------ */

type ShotT = Omit<ConceptShot, "light" | "beat" | "what" | "action" | "where"> & {
  /** "tone" uses the light that matches the chosen tone. */
  light: LightId | "tone";
  beat: string;
  what: string;
  action: string;
  where: string;
};

type Archetype = {
  id: string;
  title: string;
  hook: string;
  logline: string;
  why: string;
  tones: ToneId[];
  categories: CategoryId[];
  goals: GoalId[];
  shots: ShotT[];
  sound: string;
  endline: string;
};

// {p} = the product, {P} = the product with a capital, {b} = the brand
const ARCHETYPES: Archetype[] = [
  {
    id: "impossible-location",
    title: "Nowhere on Earth",
    hook: "We put {p} somewhere no film crew could ever stand.",
    logline: "A vast, empty landscape. One object in it that clearly doesn't belong, and looks completely at home.",
    why: "Scale makes a small product feel important. This is the shot a traditional shoot can't afford, which is exactly why it gets a second look.",
    tones: ["premium", "mysterious", "bold"],
    categories: ["beauty", "fashion", "tech", "bags", "other"],
    goals: ["launch", "aware"],
    shots: [
      { size: "wide", subject: "place", light: "golden", move: "rise", lens: "24", seconds: 3, beat: "Black-sand desert at dawn. The camera lifts over a ridge.", what: "an endless black-sand desert with wind-carved dunes", action: "thin mist drifts low across the ground", where: "at first light" },
      { size: "wide", subject: "product", light: "golden", move: "push", lens: "35", seconds: 3, beat: "Far below, something small catches the sun.", what: "{p} standing alone", action: "sunlight catches its edge as the camera closes in", where: "on a flat black rock in the middle of the desert" },
      { size: "macro", subject: "product", light: "tone", move: "pan", lens: "100", seconds: 2, beat: "Fine sand slides across the surface, grain by grain.", what: "the surface of {p}", action: "fine sand blows across it and falls away", where: "" },
      { size: "close", subject: "product", light: "tone", move: "orbit", lens: "85", seconds: 4, beat: "A slow orbit. The light flares as it passes behind.", what: "{p}", action: "a lens flare blooms as the light passes behind it", where: "against a blurred horizon" },
      { size: "medium", subject: "title", light: "tone", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "Wind, one low sustained note, then silence on the end card.",
    endline: "{b}. Out of this world.",
  },
  {
    id: "macro-world",
    title: "Closer",
    hook: "So close to {p} that it stops being a product and becomes a landscape.",
    logline: "Four extreme close-ups that feel like aerial shots of another planet. Only the last frame pulls back far enough to show what it is.",
    why: "Texture sells. People stop scrolling for something they can't quite identify, and the reveal lands the product name at the moment of most attention.",
    tones: ["calm", "premium", "mysterious"],
    categories: ["beauty", "drink", "home", "fashion"],
    goals: ["sell", "launch"],
    shots: [
      { size: "macro", subject: "product", light: "tone", move: "pan", lens: "100", seconds: 3, beat: "A ridge of light. Droplets the size of boulders.", what: "the surface of {p} covered in tiny water droplets", action: "one droplet swells and rolls downward", where: "" },
      { size: "macro", subject: "product", light: "tone", move: "push", lens: "100", seconds: 3, beat: "Drifting through an edge, a seam, a curve.", what: "the edge and seam detail of {p}", action: "the focus slides slowly along the edge", where: "" },
      { size: "top", subject: "product", light: "studio", move: "orbit", lens: "50", seconds: 3, beat: "From above: what it's made of, laid out in rings.", what: "{p} at the centre of concentric rings of its raw ingredients and materials", action: "the arrangement rotates slowly", where: "on a dark stone surface" },
      { size: "close", subject: "product", light: "tone", move: "push", lens: "85", seconds: 3, beat: "The pull-back. Now we see what we've been looking at.", what: "{p}", action: "the camera eases back to reveal the whole product", where: "on a dark reflective surface" },
      { size: "medium", subject: "title", light: "tone", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "Close, tactile sound design: a drip, a soft click, breath-quiet pads.",
    endline: "{b}. Look closer.",
  },
  {
    id: "one-take",
    title: "The Room Changes",
    hook: "One continuous shot. {P} stays still and the whole world changes around it.",
    logline: "A grey, ordinary room. As the camera circles the product, colour and life spread outward from it until the room is somewhere else entirely.",
    why: "It turns the benefit into a picture: things get better where this product is. A single unbroken take also holds attention better than a string of cuts.",
    tones: ["playful", "bold"],
    categories: ["home", "drink", "beauty", "tech", "other"],
    goals: ["launch", "aware", "sell"],
    shots: [
      { size: "wide", subject: "product", light: "daylight", move: "push", lens: "24", seconds: 3, beat: "A flat grey room. One thing on the table.", what: "{p} on a plain table", action: "the camera glides toward it", where: "in an empty, colourless grey room" },
      { size: "medium", subject: "product", light: "tone", move: "orbit", lens: "35", seconds: 4, beat: "As we circle, colour floods out from the product across the walls.", what: "{p}", action: "vivid colour and plants spread outward from it across the table, walls and floor", where: "in a room transforming from grey to full colour" },
      { size: "close", subject: "hands", light: "tone", move: "handheld", lens: "50", seconds: 3, beat: "A hand reaches in and picks it up.", what: "a hand picking up {p}", action: "the hand lifts it into the light", where: "in a bright, colourful room" },
      { size: "close", subject: "product", light: "tone", move: "static", lens: "85", seconds: 2, beat: "Held up, in focus, the room glowing behind.", what: "{p} held up to the camera", action: "the background shimmers softly out of focus", where: "" },
      { size: "medium", subject: "title", light: "tone", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "A muffled room tone that opens up into a bright, rhythmic track as the colour spreads.",
    endline: "{b}. Changes the room.",
  },
  {
    id: "day-with-it",
    title: "A Day With It",
    hook: "No voiceover, no claims. Just one good day, with {p} in every part of it.",
    logline: "Morning light to evening glow in five quiet moments. The product is never the point of the scene and is always in it.",
    why: "It sells the life, not the object, which is what works for products people use every day. It also cuts down into five separate posts.",
    tones: ["calm", "playful"],
    categories: ["home", "drink", "fashion", "bags", "beauty"],
    goals: ["sell", "aware"],
    shots: [
      { size: "close", subject: "hands", light: "golden", move: "handheld", lens: "50", seconds: 3, beat: "Morning. A hand finds it on the windowsill.", what: "a hand reaching for {p}", action: "fingers close around it in warm morning light", where: "on a sunlit windowsill" },
      { size: "medium", subject: "person", light: "daylight", move: "pan", lens: "35", seconds: 3, beat: "Midday, out in the city, mid-stride.", what: "a person walking with {p}", action: "they move through the frame, unhurried", where: "on a bright city street" },
      { size: "top", subject: "product", light: "daylight", move: "static", lens: "50", seconds: 3, beat: "From above: the table, the day's things, and it.", what: "{p} among everyday objects", action: "a hand slides a notebook into frame", where: "on a wooden table, seen from directly above" },
      { size: "close", subject: "product", light: "golden", move: "push", lens: "85", seconds: 3, beat: "Evening. The last light catches it.", what: "{p}", action: "the last sunlight moves slowly across it", where: "on a balcony ledge at sunset" },
      { size: "medium", subject: "title", light: "golden", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "Natural sound from each scene, tied together by a soft acoustic motif.",
    endline: "{b}. Part of the day.",
  },
  {
    id: "built-from-nothing",
    title: "Made of This",
    hook: "We never show a factory. {P} assembles itself out of what it's made from.",
    logline: "Raw material in motion: liquid, metal, fibre, light. It gathers, locks together and resolves into the finished product in one fluid sequence.",
    why: "It makes quality visible without a single spec on screen. Ideal when what goes into the product is the reason to buy it.",
    tones: ["premium", "mysterious", "bold"],
    categories: ["tech", "beauty", "drink", "fashion", "other"],
    goals: ["launch", "sell"],
    shots: [
      { size: "macro", subject: "place", light: "moody", move: "pan", lens: "100", seconds: 3, beat: "Molten, glowing material flows through darkness.", what: "streams of glowing amber liquid", action: "the streams flow and merge in slow motion", where: "in a black void" },
      { size: "close", subject: "product", light: "moody", move: "static", lens: "85", seconds: 3, beat: "Pieces lift, turn and lock together in mid-air.", what: "the separate parts of {p} floating", action: "the parts rotate and snap together precisely", where: "in a dark studio with a single hard light" },
      { size: "medium", subject: "product", light: "tone", move: "orbit", lens: "50", seconds: 4, beat: "Complete. A slow orbit as the light comes up.", what: "{p}, fully assembled", action: "the light rises to reveal every surface", where: "on a dark reflective plinth" },
      { size: "macro", subject: "product", light: "tone", move: "push", lens: "100", seconds: 2, beat: "One detail, perfect.", what: "the finest detail on {p}", action: "the focus settles and holds", where: "" },
      { size: "medium", subject: "title", light: "tone", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "Deep, physical sound design: flow, weight, a clean mechanical lock. No music until the end card.",
    endline: "{b}. Made properly.",
  },
  {
    id: "miniature-world",
    title: "Small World",
    hook: "{P} is the tallest building in a tiny city, and everyone there is having a great day.",
    logline: "A handmade miniature world built around the product: tiny cars, tiny people, tiny weather. Then a full-size hand reaches in.",
    why: "Charm travels. Miniatures are endlessly rewatchable, people share them, and the scale gag keeps the product at the centre of every frame.",
    tones: ["playful", "bold"],
    categories: ["drink", "home", "beauty", "other", "bags"],
    goals: ["aware", "launch"],
    shots: [
      { size: "wide", subject: "place", light: "daylight", move: "pan", lens: "24", seconds: 3, beat: "A tiny, busy city. Something enormous on the skyline.", what: "a detailed miniature city with tiny cars and people, tilt-shift", action: "tiny traffic moves along the streets", where: "on a tabletop" },
      { size: "medium", subject: "product", light: "daylight", move: "rise", lens: "35", seconds: 3, beat: "We rise up the side of it like a skyscraper.", what: "{p} towering over miniature buildings", action: "tiny window-cleaners work their way up its side", where: "in the centre of the miniature city" },
      { size: "top", subject: "product", light: "daylight", move: "orbit", lens: "50", seconds: 3, beat: "From above: the whole city is built around it.", what: "{p} at the centre of a miniature city plaza", action: "tiny people gather around its base", where: "seen from directly above" },
      { size: "close", subject: "hands", light: "tone", move: "handheld", lens: "50", seconds: 3, beat: "A giant hand reaches in and takes it. The city cheers.", what: "a full-size hand lifting {p} out of the miniature city", action: "tiny confetti bursts from the rooftops", where: "" },
      { size: "medium", subject: "title", light: "tone", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "A bouncy, handmade-feeling track with tiny city sounds on top.",
    endline: "{b}. Kind of a big deal.",
  },
  {
    id: "seasons",
    title: "Still Here",
    hook: "A whole year passes in ten seconds. {P} doesn't move.",
    logline: "The camera never cuts away. Snow falls and melts, flowers open, leaves turn and drop, while the product stands exactly where it was.",
    why: "It says 'lasting' and 'dependable' without a word. Time-lapse is also hypnotic to watch and loops perfectly on social.",
    tones: ["calm", "premium"],
    categories: ["home", "fashion", "bags", "beauty", "other"],
    goals: ["aware", "sell"],
    shots: [
      { size: "wide", subject: "product", light: "daylight", move: "static", lens: "35", seconds: 3, beat: "Winter. Snow settles around it.", what: "{p} on a stone ledge", action: "snow falls and settles in fast time-lapse", where: "in a quiet garden in winter" },
      { size: "medium", subject: "product", light: "golden", move: "static", lens: "50", seconds: 3, beat: "The snow melts. Green pushes up and flowers open.", what: "{p} on a stone ledge", action: "snow melts and wildflowers bloom around it in time-lapse", where: "in the same garden in spring" },
      { size: "macro", subject: "product", light: "tone", move: "push", lens: "100", seconds: 2, beat: "Summer rain beads on the surface.", what: "raindrops on the surface of {p}", action: "drops gather and run down", where: "" },
      { size: "close", subject: "product", light: "golden", move: "push", lens: "85", seconds: 4, beat: "Autumn. Leaves fall past it. It hasn't moved.", what: "{p}", action: "amber leaves drift down past it", where: "in the same garden in autumn light" },
      { size: "medium", subject: "title", light: "golden", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "One piano phrase that develops across the four seasons.",
    endline: "{b}. Made to last.",
  },
  {
    id: "the-reveal",
    title: "Lights Up",
    hook: "Ten seconds of darkness and one moving light. You don't see {p} until you really want to.",
    logline: "A blade of light slides across something in the dark: an edge, a curve, a glint. Then every light comes on at once.",
    why: "Suspense is the cheapest way to hold attention, and a launch is the one moment a product can genuinely be a secret.",
    tones: ["mysterious", "premium", "bold"],
    categories: ["tech", "fashion", "beauty", "bags", "drink", "other"],
    goals: ["launch"],
    shots: [
      { size: "macro", subject: "product", light: "moody", move: "pan", lens: "100", seconds: 3, beat: "Black frame. A thin line of light travels along an edge.", what: "one edge of {p} in near-total darkness", action: "a thin blade of light slides along the edge", where: "" },
      { size: "close", subject: "product", light: "moody", move: "pan", lens: "85", seconds: 3, beat: "A silhouette. The light moves behind it.", what: "the silhouette of {p}", action: "a light moves behind it, outlining its shape", where: "in a dark studio with drifting haze" },
      { size: "medium", subject: "product", light: "studio", move: "static", lens: "50", seconds: 2, beat: "Every light snaps on.", what: "{p}", action: "the studio lights switch on all at once", where: "on a plinth in a clean studio" },
      { size: "close", subject: "product", light: "tone", move: "orbit", lens: "85", seconds: 4, beat: "A slow, proud orbit.", what: "{p}", action: "reflections travel across its surface", where: "on a dark reflective surface" },
      { size: "medium", subject: "title", light: "tone", move: "static", lens: "50", seconds: 3, beat: "End card.", what: "", action: "", where: "" },
    ],
    sound: "A rising tone, a hard cut to silence, then one hit when the lights come on.",
    endline: "{b}. Here now.",
  },
];

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
};

/** "A Matte Black Can of Cold Brew." → "matte black can of cold brew" */
export const tidyProduct = (raw: string) =>
  raw
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "")
    .replace(/^(a|an|the|our|my)\s+/i, "")
    .slice(0, 80);

const article = (p: string) => (/^[aeiou]/i.test(p) ? "an" : "a");

function fill(text: string, product: string, brand: string) {
  const withArticle = `${article(product)} ${product}`;
  return text
    .replaceAll("{P}", withArticle.charAt(0).toUpperCase() + withArticle.slice(1))
    .replaceAll("{p}", withArticle)
    .replaceAll("{b}", brand);
}

export function inputMeta(input: ConceptInput) {
  const tone = tones.find((t) => t.id === input.tone) ?? tones[0];
  const category = categories.find((c) => c.id === input.category) ?? categories[categories.length - 1];
  const platform = platformsList.find((p) => p.id === input.platform) ?? platformsList[0];
  return { tone, category, platform };
}

export function localConcepts(input: ConceptInput): ConceptResult {
  const { tone, category, platform } = inputMeta(input);
  const product = tidyProduct(input.product).toLowerCase() || "your product";
  const brand = input.brand.trim().slice(0, 40) || "Your brand";
  const seed = `${brand}|${product}|${input.tone}|${input.goal}`;

  const ranked = ARCHETYPES.map((a) => ({
    a,
    score:
      (a.tones[0] === input.tone ? 4 : a.tones.includes(input.tone) ? 2.5 : 0) +
      (a.categories.includes(input.category) ? 1.5 : 0) +
      (a.goals.includes(input.goal) ? 1 : 0) +
      hash(seed + a.id) * 1.4,
  }))
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
    .map((r) => r.a);

  const concepts: Concept[] = ranked.map((a) => ({
    id: a.id,
    title: a.title,
    hook: fill(a.hook, product, brand),
    logline: fill(a.logline, product, brand),
    why: fill(a.why, product, brand),
    sound: a.sound,
    endline: fill(a.endline, product, brand),
    shots: a.shots.map((s) => ({
      ...s,
      light: s.light === "tone" ? tone.light : s.light,
      beat: fill(s.beat, product, brand),
      what: fill(s.what, product, brand),
      action: fill(s.action, product, brand),
      where: fill(s.where, product, brand),
    })),
  }));

  return { concepts, ratio: platform.ratio, look: tone.look, shape: category.shape, engine: "studio" };
}
