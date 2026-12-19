# Centricon (centriconlabs.com): full project handoff

_Also published as a doc: https://claude.ai/artifact/MMvZjuP3GyvbqWDLNnpT9k_

_Written 19 Dec 2026. Covers the original claude.ai project (Oct 2026) and every thread in the "Cent WEbsite" project up to today. No passwords, API keys or upload tokens are included._

---

## 1. TL;DR: where things stand

| Area | Status |
|---|---|
| **Website** | Next.js 16 site with 4 free lead tools is **live on Hostinger at centriconlabs.com** (Pharr uploaded it on 30 Nov). |
| **Pending deploy** | `deploy/centricon-site-seo-perf.zip` (SEO fixes + Services lag fix) is **built but not confirmed live**. Upload blocked twice by the PC's safety check; Hostinger connector is signed out. |
| **Lead capture** | Forms work, but **no lead destination is set** (`LEAD_WEBHOOK_URL` or Resend). Leads only reach you if the visitor sends the pre-written WhatsApp/email message. |
| **Placeholders on the live site** | Prices (`lib/pricing.ts`) and all 6 Work items (`lib/site.ts`) are still placeholders. |
| **SEO** | Search Console + Bing verified, sitemap (11 pages) submitted, Clutch profile live. Google Business Profile created but **unverified** (needs street address + phone). |
| **Sales** | Tracker with 18 researched UAE/Pakistan brands + 7 draft emails. **Nothing sent yet.** Waiting on teasers, sign-off name, prices, work link. |
| **Video studio** | Free WanGP studio on Kaggle works (studio.centriconlabs.com). Slow on T4s. 500 Hostinger GPU credits unused. |
| **Growth** | 3 reel ideas drafted in Buffer (1/3/5 Dec). Instagram in Buffer was disconnected. No analytics installed. |

---

## 2. The business

- **Company:** Centricon (brand name; domain centriconlabs.com). Founded **2024** (per Pharr, used on Clutch). Team size entered on Clutch: **10–49** (set by Pharr).
- **Location:** Karachi, Pakistan. Address kept private. Gulshan-e-Iqbal, Karachi 75300 used on Clutch as an area-level placeholder (no street number).
- **Positioning:** an **AI film and video studio** that also builds AI systems. Homepage leads with AI video; engineering services (AI agents, web/mobile apps) sit lower down.
- **Services:** brand films, product ads, social content (Reels/TikTok/Shorts), AI avatar videos, music visuals, video localisation (dubbing + lip-sync). Also product photography, motion graphics, brand identity, AI agents, web/mobile apps.
- **Contact details used everywhere:**
  - contact@centriconlabs.com (projects), info@centriconlabs.com (general). These were Claude's guess at what Pharr asked for; never explicitly confirmed. The old Gmail address was removed from the site.
  - Phone / WhatsApp: +92 343 3021725
  - LinkedIn: https://www.linkedin.com/company/centricon-tech/ (page was created from Pharr's personal profile; Pharr said "leave it for now")
- **Instagram:** @saalghoull looked like the showcase account (2 reels in late Nov, 154 views). Not confirmed whether Centricon has its own account.
- **Target customers (outbound):** product brands with good photos and no video: skincare, fragrance, jewellery, accessories, home fragrance, in the **UAE** and **Pakistan**.
- **Core offer / lead magnet:** a **free 5-second AI teaser** made from the prospect's own product photo.

---

## 3. Timeline

| Date | What happened | Where |
|---|---|---|
| 10 Oct | Redesign plan: reposition as AI video studio, Next.js rebuild, new logo, Claude Design | Original chat "Website redesign plan" |
| 10 Oct | Claude Design canvas: 3 hero directions + 4 logo concepts (red/condensed look, later superseded) | Original chat |
| 12 Oct | Pharr picked their own logo (stacked concentric C + ENTRICON vertical, amber on charcoal). Brand guidelines + 14 vector logo files + Flow prompt pack made. Brilean.com chosen as layout reference | Original chat |
| 12 Oct | Hero loop video made from Pharr's Flow take (amber drop into black ink, 5.4 s seamless loop). Brand setup written into `E:\cent new\centricon-web` | Original chat |
| 12 Oct | First Next.js site built: Home, Services, Studio, Contact, Privacy | Original chat |
| 13–14 Oct | Logo intro animation, per-section motion system, rolling hero ("We make [films / product ads / ...] with AI"), Lenis smooth scroll, hydration fix | Original chat |
| 13 Oct | Project upgraded to a Claude Code project | |
| 16–17 Nov | Lead-tools plan, then `site-upgrade` branch: 4 free tools, Work page, contact form, motion, Next 16.4.6 | [Build lead tools and upgrade site] |
| 30 Nov | Growth pulse: no measurable leads/sales; 3 actions; Buffer reels drafted | [Grow Centricon with a growth pulse] |
| 30 Nov | Deploy: emails added, `site-upgrade` pushed to GitHub, Hostinger upload blocked; Pharr deployed it themself | [Deploy site to centriconlabs.com] |
| 1 Dec | Hostinger plan reviewed; SEO: SSL/CDN checked, Search Console, sitemap, GBP created, robots OK, Bing verified | [Set up SEO for centriconlabs.com] |
| 3 Dec | GSC/Bing check, indexing requested; SEO + AI-visibility audit; SEO fixes built (`centricon-site-seo.zip`); upload blocked | SEO thread |
| 4 Dec | Listing profile kit; Clutch profile published; Services lag fixed (`centricon-site-seo-perf.zip`); local folder overwritten with latest code | SEO thread, [Fix laggy services section] |
| 5 Dec | ComfyUI on Kaggle (from project chat), then WanGP studio + studio.centriconlabs.com launcher | [Set up free multi-model video studio] |
| 5–6 Dec | Free GPU + open video model research; Higgsfield cost comparison; Lightning AI check | [Find free GPU compute and video models] |
| 8 Dec | Ideas for using the Hostinger plan more | Project chat |
| 9 Dec | Sales pipeline: tracker (18 brands) + outreach playbook, Sellbird reviewed | [Build Centricon sales pipeline] |

The two other original chats (3d32f0fe… and f99ec4e8…) are **empty** (no messages).

---

## 4. Brand and design

- **Logo:** stacked concentric "C" rings with ENTRICON running vertically; amber + charcoal. Redrawn as vector by Claude (closely matches Pharr's WhatsApp image, `knowledge/WhatsApp Image 2026-10-11 at 11.37.07 PM.jpeg`). 14 files in `public/brand/` (vertical logo on dark/light, white/black one-colour, mark only, horizontal lockup, wordmark).
- **Colour:** charcoal and steel greys; amber kept to about 5% of any page. On light backgrounds buttons are near-black (amber too pale).
- **Type:** Manrope (headlines/body), Montserrat (wordmark, small uppercase labels), JetBrains Mono (timecodes). All Google Fonts.
- **Layout reference:** brilean.com: alternating dark/light panels, small section tags, thin-line service lists; video instead of illustrations.
- **Brand guidelines + Flow prompt pack:** in the original chat's Claude Design system (asset IDs W1–W5 work tiles, S1–S6 service loops, H2 showreel opener, P1/P2 stills). Rule: don't generate the logo animation in a video model; it's done in code.
- **Hero video:** `public/video/hero/` (desktop MP4 1.1 MB, WebM 0.4 MB, mobile 720×1280 0.6 MB, 2 posters) + `public/images/hero-still-rings.jpg`.
- **Remaining assets never made:** W1–W5 and S1–S6 clips (the site uses WebGL "scene" stand-ins), showreel.

---

## 5. Website architecture

**Stack:** Next.js 16.4.6 (App Router, `cacheComponents`, Turbopack), React 19.3, Tailwind 4, TypeScript, Lenis 1.3.26 (smooth scroll), zod, `@anthropic-ai/sdk`. Node.js app (needs Node hosting because of API routes).

**Repo:** GitHub `centricontech-spec/Centricon-website`. `main` = older code (base commit `a511b3e "dd"`). **`site-upgrade` branch** = upgraded site + emails (pushed 30 Nov). The later SEO and lag fixes are **not** on GitHub; they exist only as patches/zips in project files and in Pharr's local folder.

**Local folders on Pharr's PC (Musfar-devel):**
- `E:\cent new\centricon-web`: **the real site**. Overwritten on 4 Dec with the latest code (SEO + lag fix, 92 files). Old code kept on git branch `musfer-v1`.
- `E:\centricon`: the **old Vite/React site**, not live. Also holds `video-studio/` files.

**Pages (11 in sitemap):** `/`, `/services`, `/work`, `/studio`, `/contact`, `/privacy`, `/tools`, `/tools/brief`, `/tools/storyboard`, `/tools/prompt-lab`, `/tools/teaser`.

**Free lead tools:**
1. **Video Brief Builder** (`/tools/brief`): form → instant price range + timeline → sends brief.
2. **Concept & Storyboard Generator** (`/tools/storyboard`): 3 ad concepts with shot lists, frames and prompts; concepts 2–3 unlock with email. Uses Claude if `ANTHROPIC_API_KEY` is set, otherwise a built-in engine.
3. **Prompt Lab** (`/tools/prompt-lab`): prompts for Veo, Kling, Sora, Runway, Seedance (traffic/SEO play).
4. **Free product teaser** (`/tools/teaser`): photo upload request; turnaround "3 working days"; cap 10/week in tracker notes.

**API routes:** `app/api/lead/route.ts` (all forms POST here), `app/api/concepts/route.ts` (storyboard AI).

**Environment variables** (none set in production yet, as far as we know):

| Variable | Purpose |
|---|---|
| `LEAD_WEBHOOK_URL` | POST every lead as JSON (Discord/Slack/Zapier/Make/n8n) |
| `RESEND_API_KEY`, `LEAD_EMAIL_TO`, `LEAD_EMAIL_FROM` | Email leads via Resend (alternative to webhook) |
| `ANTHROPIC_API_KEY` | Optional: Claude writes storyboard concepts |
| `CONCEPTS_DAILY_CAP` | Optional: daily Claude-call cap (default 150) |
| `NEXT_PUBLIC_SITE_URL` | Defaults to https://centriconlabs.com |

**Key edit points:** `lib/site.ts` (all copy, contact info, `work`, `teaser`, `heroReel`), `lib/pricing.ts` (`showPrices`, price ranges), `lib/concepts.ts`, `lib/shots.ts`.

**Motion:** logo intro (rings draw, letters merge into header), per-section effects (film-strip ticker, focus-pull, line-draw, converge, amber timeline, scramble, ripple), WebGL scene frames, hover reel, page transitions. Respects reduced motion; shows everything after 4 s if scripts fail.

**Analytics events:** `tool_start`, `lead_submit`, `prompt_copy` etc. fire to GA/GTM/Plausible **if installed** (none installed yet).

---

## 6. Hosting and deploy

**Hostinger account** (checked 1 Dec, PKR/year):
- Unlimited Web Hosting: active to **30 Nov 2027**, Rs 27,588, **auto-renew off**
- centriconlabs.com (.COM): to **30 Nov 2027**, Rs 4,455, **auto-renew off**
- Ecommerce Growth: free trial (Rs 7,188 after)
- Starter Business Email: free trial (renews Rs 11,940)
- .TECH domain: cancelled, expired 4 Oct 2026
- Lifetime SSL active, HTTP→HTTPS redirect, Hostinger CDN on, server-side cache **off** (left off; may conflict with Next.js)
- Subdomain **studio.centriconlabs.com** hosts the video studio launcher (PHP)
- **500 GPU credits** (separate GPU hosting; RTX 4090 ≈ 42 credits/h)

**How deploys have worked:** the cloud workspace can't reach Hostinger's file server, and Pharr's PC blocked Claude-issued upload keys twice. The working route is **Pharr uploads the zip in hPanel (File Manager → public_html / Node.js app, Next.js)**. Auto-deploy from GitHub needs GitHub connected once in hPanel (Websites → Manage → Advanced → Git); Pharr declined that on 30 Nov. On 30 Nov the connector briefly showed no websites (possibly a different account linked); by 1 Dec the site was live and visible.

**Deploy packages:**

| File | Contents | Status |
|---|---|---|
| `deploy/centricon-site.zip` | site-upgrade + emails | **Live** (deployed 30 Nov by Pharr) |
| `deploy/centricon-site-seo.zip` | + SEO fixes | Superseded |
| `deploy/centricon-site-seo-perf.zip` | + SEO fixes + Services lag fix | **Deploy this next** (not confirmed live) |
| `deploy/latest-source/` | Unzipped source of the seo-perf version | Reference copy |
| `deploy/seo-fixes.patch` | Karachi in footer/studio, location + services schema, llms.txt, new titles/descriptions, tool explainers/FAQs, "Example estimate" label | Not on GitHub |
| `deploy/services-lag-fix.patch` | Shader frames 30 fps + ~30% fewer pixels, no per-frame re-measure, hover preview lazy, removed header blur and reel arrow buttons | Not on GitHub |
| `deploy/site-upgrade-with-emails.bundle` | Git bundle used to push `site-upgrade` | Already pushed |
| `site-upgrade/site-upgrade.bundle` + `HOW-TO-APPLY.md` | Original 17 Nov upgrade bundle and steps | Superseded by the above |

Check after deploying: https://centriconlabs.com/llms.txt should return 200 (it was 404 on 3 Dec), and scroll the Services section on a real GPU.

---

## 7. SEO and AI visibility

**Done:**
- Google Search Console: Domain property, verified by DNS TXT via Hostinger API (SPF record kept). Sitemap submitted, 11 pages found. Indexing requested for `/services` (3 Dec). Homepage and `/tools` already on Google then; others "crawled, not yet indexed" (normal for a new site).
- Bing Webmaster Tools: verified by DNS, sitemap submitted, all 11 URLs submitted for crawling. Bing feeds ChatGPT search and Copilot; check its "AI Performance" report.
- robots.txt allows all crawlers incl. GPTBot, ClaudeBot, PerplexityBot. Every page has title, description, canonical, one H1; homepage has Organization schema.
- Google Business Profile **"Centricon"**: Video production service, Karachi + Pakistan service areas, address hidden, phone + website, 5 services, description. **Not verified.** Extra categories (Video editing service, Marketing agency) still to add from the Google Search "my business" panel.
- **Clutch:** live at https://clutch.co/profile/centricon. $1,000+ min project, $25–49/hr (Claude's pick, Pharr said "whatever you see fit"), founded 2024, 10–49 staff. Location verification takes 7–10 business days. Services show AI Agents/Gen AI at 15% each.
- Visibility audit artifact: "Centricon visibility audit". Listing kit: `growth/listing-profile-kit.md`.

**Audit findings (3 Dec):** crawlable and well-formed, but almost nothing else on the web mentions Centricon. Searches (incl. the brand name) returned Clutch, DesignRush, Sortlist, GoodFirms, Fiverr and a different company "Centific". Fix order: get listed → say "Karachi" on site → publish llms.txt → stronger homepage title → explainers on thin tool pages (items 2–5 are in the pending zip). **Recheck on 3 Jan 2027.**

**Reel learnings applied:** free do-follow backlinks are a foundation only; pick relevant ones (Behance, Dribbble, Vimeo, YouTube, Brownbook, ProvenExpert, About.me, Crunchbase + the 4 agency directories). Don't mass-publish unreviewed AI blog posts (Google penalty risk). Self-hosted SEO tool repos skipped for now.

**Open:** DesignRush, Sortlist, GoodFirms signups (Pharr creates account, Claude fills profile); GBP verification; LinkedIn link on Clutch; client reviews.

---

## 8. Sales pipeline and outreach

- **Files:** `sales-pipeline/centricon-pipeline.xlsx` (Dashboard, Pipeline, Inbound, How to use) and `sales-pipeline/outreach-playbook.md`.
- **Decision (9 Dec):** "Claude pipeline now, Sellbird later." Sellbird = free open-source Claude agent for cold outreach (from a reel); set up only after a separate sending mailbox exists.
- **Prospects (18):** UAE: O by Ola, AÏZA, Oria Jewelry, Bil Arabi, SAAF Skincare, L'Afshar, SMPL Skin, The Rume, Reverve Active, Lilly The Twilly, Reemami, IkkiU, Heveya. Pakistan: Fused Skincare, Serendipity by Rooj, Primary Skincare, CoNatural, Hira Ali Beauty. 7 have personal first-email drafts; the other 11 go via Instagram DM/contact form.
- **Stages:** Found → Researched → Teaser made → Contacted → Replied → Call booked → Proposal → Won / Lost (0 = not a fit).
- **Sequence:** Day 0 email with free teaser link → day 3 idea → day 7 proof + price → day 14 break-up. Plain text, <120 words, Tue–Thu 9–11 AM their time, max ~20/day from centriconlabs.com.
- **Sending:** manually from contact@centriconlabs.com for now. Above ~20/day use a separate domain (e.g. hello@getcentricon.com is the example in the tracker).
- **Waiting on Pharr:** make teasers for top prospects (or say "send without teasers"), the name to sign with, real starting prices, one work link, yes/no to a **Monday scheduler** (find 10–15 new brands, draft emails, list due follow-ups). Nothing has been sent.

---

## 9. Growth

- **Growth pulse (30 Nov)** artifact: "Centricon growth pulse". Finding: no sale, lead or review is counted anywhere, so growth can't be measured.
- **Three actions:** (1) launch with lead capture + analytics, (2) replace placeholder portfolio and prices, (3) reels that lead to Centricon: 3/week, open on the punchline, end with a "free teaser" card → `/tools/teaser`.
- **Done:** 3 reels drafted in Buffer Ideas for Tue 1, Thu 3, Sat 5 Dec at 7 PM; `growth/launch-checklist.md`.
- **Still needed from Pharr:** a Discord/Slack webhook for leads, real prices, 3–6 real videos, reconnect Instagram in Buffer, add `/tools/teaser` to Instagram bio, install Plausible or GA.
- **Hostinger plan ideas offered (not started):** business email, client review portal subdomain, WordPress blog for SEO, campaign landing pages, internal tools (PHP/MySQL), cron jobs, password-protected file delivery, hosting client sites, Ecommerce trial for fixed-price packages.

---

## 10. Video studio and GPU research

**Studio (built 5 Dec):** Kaggle notebook "Centricon Video Studio" (GPU T4 x2, internet on) installs **WanGP v20.41**, opens it through a Cloudflare tunnel with a password lock, and posts the live link so **https://studio.centriconlabs.com** (PHP launcher on Hostinger) forwards to it. Default model Wan 2.2 FastWan 5B.

- Routine: open studio.centriconlabs.com → "Start it on Kaggle" → Run All → wait 3–4 min → generate → download videos → Run → Stop session.
- Password: set a Kaggle secret `STUDIO_PASSWORD`, otherwise one is generated and printed each run.
- **Tested on T4 (4 s clip):** Wan 2.2 FastWan 5B 480p 3 m 40 s (720p 8 m 12 s); Hunyuan 1.5 480p 10 m 25 s; MiniMax H3 HyperFlow Flash ran out of memory at the end.
- Fresh-session restart test was skipped (Pharr stopped the session). Pharr's verdict: too slow, "kind of useless" for final output.
- Earlier attempt: ComfyUI + Wan 2.2 5B on Kaggle (8 s clip took ~22 min, quality poor). Open Generative AI was considered but its free mode needs the desktop app, so WanGP's own web UI was chosen.
- Files: `video-studio/` (notebook, `kit/studio.py`, `kit/launch_wgp.py`, `launcher/index.php`, test frames). Also copied to `E:\centricon\video-studio`. Guide artifact: "Video Studio: how to use it".

**Research findings (`research/Free GPUs and open video models.md`, 5–6 Dec):**
- Kaggle (~30 GPU-h/week on 2x T4) is the only dependable free GPU. Free Colab bans web UIs. Big clouds give no free monthly GPU to individuals. HF ZeroGPU ~5 min/day. Modal $30/month (code only). Lightning AI = one-time 30 credits (~35 h on an L4), phone required.
- Seedance and Kling are **closed**. Best open models: MiniMax H3 / HyperFlow H3 Flash (with audio; licence excludes US/EU/UK/South Korea), LTX-2.5, Wan 2.2 (Apache 2.0).
- **Hostinger 4090 at ~42 credits/h ≈ 12 h ≈ 200+ H3 Flash clips**, roughly ₹2–10 per usable clip vs ~₹125–175 per Seedance clip on Higgsfield. Billing is hourly and continues while idle: batch, download, delete.
- Free daily credits in closed apps (Dreamina/Seedance ~100/day, Kling 66, Google Flow ~50, PixVerse 60) give ~15–25 free clips/day for top-quality shots.
- **Caveat:** the research assumed Pharr is in India (₹ prices, India licence check). Pharr is in Pakistan; Pakistan isn't excluded by the H3 licence either, but treat ₹ figures as approximate and re-check credit pricing in PKR.
- Offered but not started: run the studio on a Hostinger 4090 (scripts are portable: `python studio.py start`), WanGP on Lightning L4 guide, startup credit applications if Centricon is registered.

---

## 11. Decisions made

- Rebuild in **Next.js** (fresh project), not convert the old React site.
- Pharr's own logo design over Claude's concepts; Brilean-style layout; dark/light alternating panels.
- **No fake proof:** placeholder testimonials, client logos and stats from the old site were removed. Work items labelled "Your brand here" until real work arrives.
- Prompt generator idea reframed as tools for **brands that buy video** (brief builder, teaser, storyboard), with Prompt Lab only for traffic.
- Price ranges shown (placeholders) via `showPrices: true`.
- Deploy `site-upgrade` branch, leave `main` untouched. No GitHub link in hPanel (Pharr declined).
- GBP address hidden; verification parked by Pharr ("leave it for now", 3 Dec).
- Focus listings on Clutch, DesignRush, Sortlist, GoodFirms; skip low-value directories.
- Outreach: Claude-run pipeline first, Sellbird later; every email approved by Pharr; lead with a free teaser.
- Video: WanGP web UI over ComfyUI / Open Generative AI desktop; Kaggle for drafts, Hostinger GPU credits for volume, closed apps' free credits for hero shots.
- Centricon Chrome profile is used for Google/Kaggle actions. It has shown up under different numbers; the one named "cent" (id 6f79df9e) was the Centricon Google account.

---

## 12. Open items and next steps (priority order)

1. **Deploy `deploy/centricon-site-seo-perf.zip`** via hPanel, then confirm `/llms.txt` returns 200 and Services scrolls smoothly. Reconnect the Hostinger connector in claude.ai if you want Claude to start builds.
2. **Set a lead destination** (Discord/Slack webhook in `LEAD_WEBHOOK_URL`) in Hostinger's environment settings; test the contact and teaser forms.
3. **Install analytics** (Plausible or GA).
4. **Replace placeholders:** real prices in `lib/pricing.ts` (or `showPrices: false`), 3–6 real videos in `lib/site.ts → work`.
5. **Confirm the business email** mailboxes contact@ and info@ actually exist (Starter Business Email is on a free trial).
6. **Turn on auto-renew** for hosting and domain before Nov 2027; decide on the Ecommerce and Email trials.
7. **Commit the SEO + lag fixes to GitHub** (they only exist locally and as patches).
8. **Sales:** make teasers for the top 7, give sign-off name/prices/work link, approve the Monday scheduler, start sending.
9. **Listings:** DesignRush, Sortlist, GoodFirms; add LinkedIn to Clutch; ask past clients for reviews.
10. **GBP verification** when ready (street address + phone), plus the two extra categories.
11. **Instagram:** reconnect in Buffer, add teaser link to bio, keep 3 reels/week.
12. **Recheck SEO on 3 Jan 2027** (Search Console, Bing AI Performance, brand-name searches).
13. Optional: batch render on a Hostinger 4090 with H3 Flash; generate the W1–W5 / S1–S6 clips to replace WebGL stand-ins.

---

## 13. Where everything lives

**Project files (`/mnt/project-files/`)**

| Path | What |
|---|---|
| `HANDOFF.md` | This document |
| `UPGRADE-NOTES.md` | Notes from the claude.ai → project upgrade |
| `deploy/` | Deploy zips, patches, bundle, `latest-source/` (see section 6) |
| `site-upgrade/` | Original upgrade bundle + `HOW-TO-APPLY.md` |
| `growth/launch-checklist.md` | Go-live, lead capture, analytics, placeholders, reels |
| `growth/listing-profile-kit.md` | Copy-paste business details and directory list |
| `sales-pipeline/centricon-pipeline.xlsx` | Prospect tracker |
| `sales-pipeline/outreach-playbook.md` | Targeting, sequence, templates, 7 drafts |
| `research/Free GPUs and open video models.md` | GPU + model research with sources |
| `video-studio/` | Kaggle notebook, studio scripts, launcher, test frames |
| `knowledge/` | LinkedIn URL, original logo image |

**Artifacts (claude.ai)**
- Centricon: tools to bring traffic and leads (plan, 16 Nov)
- Centricon growth pulse (30 Nov)
- Centricon visibility audit (3 Dec)
- Video Studio: how to use it (5 Dec)
- Original chat: redesign plan doc, Claude Design canvas, brand guidelines design system, Wan 2.2 on Kaggle run guide

**Outside the project**
- Live site: https://centriconlabs.com · Studio launcher: https://studio.centriconlabs.com
- GitHub: https://github.com/centricontech-spec/Centricon-website (`site-upgrade` branch)
- Clutch: https://clutch.co/profile/centricon
- Kaggle notebook: kaggle.com/code/centricon/centricon-video-studio
- Pharr's PC: `E:\cent new\centricon-web` (live code), `E:\centricon` (old site + video-studio copy)
- Buffer: 3 reel ideas under Ideas

---

## 14. Notes for whoever picks this up

- Pharr writes short, casual messages and prefers action over questions ("go", "whatever u seem fit"), but wants to know *why* before signing up for things.
- Pharr asked that Google/Chrome actions use the **Centricon Chrome profile** and Hostinger actions use the **Hostinger connector API**.
- Uploads from Claude to Hostinger have failed every time; plan on Pharr uploading zips, or get GitHub connected in hPanel.
- Short-lived Hostinger upload tokens appeared in earlier thread logs. They expired within hours; never copy them into files.
- Project memory is off, so this file is the record.
