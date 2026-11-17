// =====================================================================================
//  PRICING FOR THE VIDEO BRIEF BUILDER
//  ---------------------------------------------------------------------------------
//  Every number in this file is a PLACEHOLDER. Set your real prices before going live.
//  All amounts are in US dollars. The builder shows a range, never a single figure.
//
//  Set `showPrices` to false to hide money completely: the builder then shows the
//  timeline and recommended format only, and says the quote follows within 24 hours.
// =====================================================================================

export const pricing = {
  showPrices: true,
  currency: "USD",
  /** Results are rounded to the nearest multiple of this. */
  roundTo: 50,
};

export type Length = { id: string; label: string; mult: number; days: number };

export type PriceService = {
  slug: string;
  name: string;
  /** What "one" means for this service. */
  unit: string;
  /** Low and high price for the first length option below. */
  base: [number, number];
  lengths: Length[];
  /** Shown in the result as the format we'd suggest. */
  format: string;
};

export const priceServices: PriceService[] = [
  {
    slug: "brand-films",
    name: "Brand film",
    unit: "film",
    base: [1500, 2800],
    lengths: [
      { id: "30", label: "30 seconds", mult: 1, days: 10 },
      { id: "60", label: "60 seconds", mult: 1.7, days: 14 },
      { id: "90", label: "90 seconds or more", mult: 2.4, days: 20 },
    ],
    format: "A story-led film with a 16:9 master and vertical and square cut-downs.",
  },
  {
    slug: "product-ads",
    name: "Product ad",
    unit: "ad",
    base: [600, 1200],
    lengths: [
      { id: "10", label: "6 to 10 seconds", mult: 1, days: 5 },
      { id: "20", label: "15 to 20 seconds", mult: 1.5, days: 7 },
      { id: "30", label: "30 seconds", mult: 2.1, days: 10 },
    ],
    format: "A product-accurate hero ad with a short cut and a long cut for each platform.",
  },
  {
    slug: "social-content",
    name: "Social content",
    unit: "month of content",
    base: [900, 1600],
    lengths: [
      { id: "4", label: "4 videos a month", mult: 1, days: 7 },
      { id: "8", label: "8 videos a month", mult: 1.8, days: 10 },
      { id: "12", label: "12 videos a month", mult: 2.5, days: 12 },
    ],
    format: "A vertical-first monthly series with hooks, captions and on-screen text.",
  },
  {
    slug: "ai-avatars",
    name: "AI avatar video",
    unit: "video",
    base: [400, 800],
    lengths: [
      { id: "1", label: "Up to 1 minute", mult: 1, days: 4 },
      { id: "3", label: "1 to 3 minutes", mult: 1.9, days: 6 },
      { id: "5", label: "3 to 5 minutes", mult: 2.7, days: 8 },
    ],
    format: "A custom presenter with lip-synced speech, script included.",
  },
  {
    slug: "music-visuals",
    name: "Music visual",
    unit: "release",
    base: [350, 700],
    lengths: [
      { id: "loop", label: "Visualiser loop", mult: 1, days: 4 },
      { id: "lyric", label: "Lyric video", mult: 2.2, days: 8 },
      { id: "full", label: "Full music video", mult: 5.5, days: 18 },
    ],
    format: "Visuals cut to the beat, with teasers sized for social.",
  },
  {
    slug: "localisation",
    name: "Localisation",
    unit: "video",
    base: [200, 400],
    lengths: [
      { id: "1", label: "Up to 1 minute", mult: 1, days: 3 },
      { id: "3", label: "1 to 3 minutes", mult: 1.8, days: 4 },
      { id: "5", label: "3 to 5 minutes", mult: 2.6, days: 6 },
    ],
    format: "Translation, voice and lip-sync, with subtitles for each market.",
  },
];

/** Each extra language (avatars, localisation) or extra A/B version adds this share of the base. */
export const perExtra = { language: 0.45, version: 0.2 };

export type AddOn = { id: string; label: string; hint: string; add: [number, number]; days: number };

export const addOns: AddOn[] = [
  { id: "script", label: "We write the script", hint: "You bring the goal, we bring the words.", add: [0, 0], days: 0 },
  { id: "voice", label: "Voiceover", hint: "A professional AI or human voice.", add: [100, 250], days: 1 },
  { id: "music", label: "Custom music", hint: "An original track, not stock.", add: [150, 400], days: 2 },
  { id: "stills", label: "Campaign stills", hint: "Five matching product images.", add: [200, 450], days: 2 },
];

export type Deadline = { id: string; label: string; hint: string; mult: number; daysMult: number };

export const deadlines: Deadline[] = [
  { id: "rush", label: "Under a week", hint: "Rush slot", mult: 1.3, daysMult: 0.55 },
  { id: "soon", label: "2 to 3 weeks", hint: "Standard", mult: 1, daysMult: 1 },
  { id: "flex", label: "A month or more", hint: "Flexible", mult: 0.95, daysMult: 1 },
  { id: "unsure", label: "Not sure yet", hint: "We'll advise", mult: 1, daysMult: 1 },
];

export type BriefInput = {
  service: string;
  length: string;
  languages: number;
  versions: number;
  addOns: string[];
  deadline: string;
};

export type Estimate = {
  low: number;
  high: number;
  days: number;
  service: PriceService;
  length: Length;
  deadline: Deadline;
};

const round = (n: number) => Math.round(n / pricing.roundTo) * pricing.roundTo;

export function estimate(input: BriefInput): Estimate | null {
  const service = priceServices.find((s) => s.slug === input.service);
  if (!service) return null;
  const length = service.lengths.find((l) => l.id === input.length) ?? service.lengths[0];
  const deadline = deadlines.find((d) => d.id === input.deadline) ?? deadlines[1];

  const extras = 1 + Math.max(0, input.languages - 1) * perExtra.language + Math.max(0, input.versions - 1) * perExtra.version;
  let low = service.base[0] * length.mult * extras;
  let high = service.base[1] * length.mult * extras;
  let days = length.days + Math.max(0, input.languages - 1) + Math.max(0, input.versions - 1);

  for (const id of input.addOns) {
    const a = addOns.find((x) => x.id === id);
    if (!a) continue;
    low += a.add[0];
    high += a.add[1];
    days += a.days;
  }

  return {
    low: round(low * deadline.mult),
    high: round(high * deadline.mult),
    days: Math.max(2, Math.round(days * deadline.daysMult)),
    service,
    length,
    deadline,
  };
}

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: pricing.currency, maximumFractionDigits: 0 }).format(n);
