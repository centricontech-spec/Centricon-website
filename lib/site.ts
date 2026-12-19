import type { ShaderScene } from "@/lib/scenes";

// All business content in one place. Edit copy here, not in the page files.

export const site = {
  name: "Centricon",
  tagline: "AI film and video studio",
  description:
    "AI video studio in Karachi making brand films, product ads, Reels and AI avatar videos for brands worldwide. Get a free estimate in 2 minutes.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://centriconlabs.com",
  location: "Karachi, Pakistan · working with clients worldwide",
  year: 2026,
};

export const contact = {
  /** Project enquiries. */
  email: "contact@centriconlabs.com",
  /** General questions. */
  infoEmail: "info@centriconlabs.com",
  phoneDisplay: "+92 343 3021725",
  phoneHref: "tel:+923433021725",
  whatsappHref: "https://wa.me/923433021725",
  linkedin: "https://www.linkedin.com/company/centricon-tech/",
  response: "We reply within 24 hours on weekdays.",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/tools", label: "Free tools" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  name: string;
  line: string;
  detail: string;
  includes: string[];
  /** Which generated scene plays beside this service (see lib/scenes.ts). */
  scene: ShaderScene;
};

export const videoServices: Service[] = [
  {
    slug: "brand-films",
    scene: "silk",
    name: "Brand films",
    line: "Story-led films for launches, campaigns and brand moments.",
    detail:
      "A film that says who you are, made from a script up. We write it, storyboard every shot, generate and direct the footage, then edit, grade and score it into a finished piece.",
    includes: ["Script and storyboard", "Generated footage, edited and colour-graded", "Music and sound design", "Cuts in 16:9, 9:16 and 1:1"],
  },
  {
    slug: "product-ads",
    scene: "orb",
    name: "Product ads",
    line: "Your product in scenes no shoot could afford.",
    detail:
      "Put your product on a mountain top, under water or in a world that doesn't exist — without a set, a crew or a location fee. Built for paid social, YouTube and TV.",
    includes: ["Concepts and storyboards", "Product-accurate hero shots", "Short and long cuts for each platform", "Versions for A/B testing"],
  },
  {
    slug: "social-content",
    scene: "feed",
    name: "Social content",
    line: "Vertical-first series for Reels, TikTok and Shorts.",
    detail:
      "A steady stream of short videos made for how people actually scroll: vertical, fast to the point, and consistent with your brand from one post to the next.",
    includes: ["Monthly content series", "9:16 first, with 1:1 and 4:5 versions", "Captions and on-screen text", "Hooks written for each platform"],
  },
  {
    slug: "ai-avatars",
    scene: "voice",
    name: "AI avatars",
    line: "Presenters and spokespeople who speak any language.",
    detail:
      "A consistent on-screen presenter for explainers, training, product walkthroughs and announcements — updated in minutes when the script changes.",
    includes: ["Custom presenter look", "Lip-synced speech in multiple languages", "Explainer and training videos", "Script writing"],
  },
  {
    slug: "music-visuals",
    scene: "spectrum",
    name: "Music visuals",
    line: "Visualisers, lyric videos and full music videos.",
    detail:
      "Visual worlds for a track: loops for streaming platforms, lyric videos and complete music videos, cut to the beat.",
    includes: ["Spotify Canvas and visualiser loops", "Lyric videos", "Full music videos", "Release teasers for social"],
  },
  {
    slug: "localisation",
    scene: "globe",
    name: "Localisation",
    line: "Dub and lip-sync your existing videos into new markets.",
    detail:
      "Take a video that already works and make it speak to a new audience: translated, voiced and lip-synced so it feels made for that market.",
    includes: ["Translation and voice", "Lip-sync to the new language", "Subtitles", "Versions per market"],
  },
];

export const creativeServices = [
  { name: "AI product photography", line: "Catalogue, campaign and lifestyle stills without a studio day." },
  { name: "Motion graphics", line: "Titles, logo animations, explainers and animated ads." },
  { name: "Brand identity", line: "Logos, visual systems and brand guidelines." },
];

export const engineeringServices = [
  { name: "AI agents and automation", line: "Assistants and workflows that take repetitive work off your team." },
  { name: "Web and mobile apps", line: "Fast, well-built products for web, iOS and Android." },
  { name: "Custom software", line: "Internal tools and platforms built around how you work." },
  { name: "Cloud and DevOps", line: "Infrastructure, deployment pipelines and monitoring that stay up." },
  { name: "Data and analytics", line: "Pipelines, dashboards and reporting you can act on." },
];

export const audiences = [
  { name: "Brands and marketing teams", line: "Launch films, campaign assets and always-on social content." },
  { name: "Agencies", line: "A production partner for AI-heavy briefs and fast turnarounds." },
  { name: "E-commerce and product companies", line: "Product ads and catalogue visuals without a studio day." },
  { name: "Artists and labels", line: "Music videos, visualisers and release content." },
];

export const steps = [
  { name: "Brief", line: "A call and a one-page brief: audience, platform, tone, deadline." },
  { name: "Script and storyboard", line: "We write it and frame every shot as a still before any video is made." },
  { name: "Generate", line: "Shots are generated, picked and redone until every frame holds up." },
  { name: "Edit, sound and grade", line: "Cut, colour-graded and scored by editors — not just exported." },
  { name: "Deliver", line: "Masters plus every cut and ratio you need: 16:9, 9:16, 1:1." },
];

export const principles = [
  { name: "The work is the pitch", line: "We'd rather show you a frame than describe a capability." },
  { name: "AI is the tool, craft is the job", line: "Generation is one step. Writing, directing, editing and grading are what make it a film." },
  { name: "Straight about limits", line: "We tell you early what AI does well, what it doesn't, and what that means for your brief." },
  { name: "One team, end to end", line: "The people who write your script are the people who deliver the final cut." },
];

/**
 * Hero headline: "We make ___ with AI." cycles through these.
 * `clip` (optional) switches the hero background per word once that footage exists,
 * e.g. clip: "product-ads" → add a matching entry to `heroClips` in components/hero.tsx.
 */
export type HeroWord = { word: string; group: "Video" | "Design" | "Software"; clip?: string };

export const heroReel: HeroWord[] = [
  { word: "films", group: "Video" },
  { word: "product ads", group: "Video" },
  { word: "social content", group: "Video" },
  { word: "avatars", group: "Video" },
  { word: "music videos", group: "Video" },
  { word: "brands", group: "Design" },
  { word: "automations", group: "Software" },
  { word: "apps", group: "Software" },
];

/** The film-strip ticker under the hero. */
export const capabilities = [
  "Brand films",
  "Product ads",
  "Social content",
  "AI avatars",
  "Music videos",
  "Localisation",
  "Product photography",
  "Motion graphics",
  "Brand identity",
  "AI agents",
  "Web and mobile apps",
];

/* ------------------------------------------------------------------------------------------
   Free tools — the four lead tools. Order here is the order on the homepage and the /tools page.
   ------------------------------------------------------------------------------------------ */
export type Tool = {
  slug: "brief" | "storyboard" | "prompt-lab" | "teaser";
  href: string;
  name: string;
  kicker: string;
  line: string;
  cta: string;
  time: string;
};

export const tools: Tool[] = [
  {
    slug: "brief",
    href: "/tools/brief",
    name: "Video Brief Builder",
    kicker: "Instant estimate",
    line: "Six quick questions. You get a price range, a timeline and the format we'd recommend.",
    cta: "Get my estimate",
    time: "2 minutes",
  },
  {
    slug: "storyboard",
    href: "/tools/storyboard",
    name: "Concept and Storyboard Generator",
    kicker: "See it before you spend",
    line: "Describe your product. Get three ad concepts, each with a shot list, storyboard frames and prompts.",
    cta: "Generate concepts",
    time: "1 minute",
  },
  {
    slug: "prompt-lab",
    href: "/tools/prompt-lab",
    name: "Prompt Lab",
    kicker: "Cinematic prompt builder",
    line: "Pick the shot, lens, light and camera move. It writes the prompt for Veo, Kling, Sora, Runway or Seedance.",
    cta: "Open the lab",
    time: "Free, no sign-up",
  },
  {
    slug: "teaser",
    href: "/tools/teaser",
    name: "Free Product Teaser",
    kicker: "Made by our team",
    line: "Send one product photo. We turn it into a five-second AI clip so you can see your product on film.",
    cta: "Request a teaser",
    time: "Back in 3 working days",
  },
];

/** The free teaser offer. Change the numbers here; the page reads them. */
export const teaser = {
  perWeek: 10,
  turnaround: "3 working days",
  clipSeconds: 5,
};

/* ------------------------------------------------------------------------------------------
   Work — the portfolio.
   Each entry with `placeholder: true` is a slot waiting for a real piece: it shows a generated
   scene and a "Sample slot" badge. To publish a piece, add its video and poster under
   public/work/, fill in the fields and remove `placeholder`.
   ------------------------------------------------------------------------------------------ */
export type WorkItem = {
  slug: string;
  title: string;
  client: string;
  kind: string;
  line: string;
  /** Generated scene used until real footage is added. */
  scene: ShaderScene;
  /** Real footage: paths under /public. */
  video?: string;
  poster?: string;
  placeholder?: boolean;
  /** Grid size on desktop. */
  span?: "wide" | "tall" | "normal";
};

export const work: WorkItem[] = [
  { slug: "brand-film", title: "Brand film", client: "Your brand here", kind: "Brand films", line: "A 60-second launch film, written and generated end to end.", scene: "silk", placeholder: true, span: "wide" },
  { slug: "product-ad", title: "Product ad", client: "Your brand here", kind: "Product ads", line: "One product, three impossible locations, cut for paid social.", scene: "orb", placeholder: true, span: "tall" },
  { slug: "social-series", title: "Social series", client: "Your brand here", kind: "Social content", line: "Twelve vertical videos a month, one consistent look.", scene: "feed", placeholder: true },
  { slug: "avatar-explainer", title: "Avatar explainer", client: "Your brand here", kind: "AI avatars", line: "A presenter who delivers the same script in six languages.", scene: "voice", placeholder: true },
  { slug: "music-visual", title: "Music visual", client: "Your artist here", kind: "Music visuals", line: "A visualiser loop and a lyric video for a single release.", scene: "spectrum", placeholder: true, span: "tall" },
  { slug: "localised-ad", title: "Localised ad", client: "Your brand here", kind: "Localisation", line: "One ad, dubbed and lip-synced for four markets.", scene: "globe", placeholder: true, span: "wide" },
];
