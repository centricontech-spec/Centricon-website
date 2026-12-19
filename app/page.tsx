import type { CSSProperties } from "react";
import Link from "next/link";
import { AnimatedLogo } from "@/components/animated-logo";
import { Hero } from "@/components/hero";
import { HoverReel } from "@/components/hover-reel";
import { Marquee } from "@/components/marquee";
import { PageTransition } from "@/components/page-transition";
import { ToolCards } from "@/components/tool-cards";
import { WorkReel } from "@/components/work-reel";
import { Arrow, ButtonLink, Container, SectionIntro, Tag, TextLink } from "@/components/ui";
import { audiences, contact, engineeringServices, steps, videoServices, work } from "@/lib/site";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

/*
  Each section has its own entrance, all drawn from the logo's ideas:
  hero        rolling words + chapter index; drifts away as you scroll
  ticker      film strip of capabilities
  who we are  focus pull — the statement sharpens out of blur
  what we make strokes — rules draw across like the logo rings, names rise out of them
  who we work with  converge — cards and words close in on the centre
  how we work timeline — an amber line runs through the steps, lighting each one
  engineering decode — heading compiles from random characters, rings draw beside it
  closing     drop — the amber full stop falls into place and ripples, like the hero footage
*/
export default function Home() {
  return (
    <PageTransition>
      <Hero lead="AI video, motion and visual production for brands plus the AI systems behind them." />

      <Marquee />

      {/* WHO WE ARE — focus pull */}
      <section className="sheet theme-light">
        <Container className="grid gap-10 py-26 md:grid-cols-12 md:py-42">
          <div className="md:col-span-3">
            <div data-reveal="up">
              <Tag>Who we are</Tag>
            </div>
          </div>
          <div className="md:col-span-9">
            <p data-reveal="focus" className="focus-pull text-balance font-display text-heading">
              Centricon is a studio for a new kind of film. We write, direct and generate video with AI, then cut,
              grade and score it the way a production house would.
            </p>
            <p data-reveal="up" style={vars({ "--i": 2 })} className="mt-8 max-w-2xl text-lead text-ink-muted">
              Brands get campaign-quality video without the cost and lead time of a shoot. And when a project needs
              software behind it, our engineers build that too.
            </p>
            <div data-reveal="up" style={vars({ "--i": 3 })} className="mt-10">
              <TextLink href="/studio">About the studio</TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* WHAT WE MAKE — strokes */}
      <section id="services" className="scroll-mt-24">
        <Container className="py-26 md:py-42">
          <SectionIntro tag="What we make" title="Video for every screen your brand lives on." motion="rise" />
          <HoverReel>
          <ul className="mt-16 border-b border-line md:mt-20">
            {videoServices.map((s, i) => (
              <li key={s.slug} data-reveal="row" data-scene={s.scene} className="svc-row relative">
                <span aria-hidden className="svc-rule" />
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex flex-wrap items-center gap-x-10 gap-y-3 py-7 md:py-9"
                >
                  <span className="svc-fade w-12 font-mono text-[13px] text-ink-muted transition-colors group-hover:text-amber-text">
                    {pad(i + 1)}
                  </span>
                  <span className="svc-mask flex-1 basis-80">
                    <span className="svc-name block">
                      <span className="inline-block font-display text-display-m transition-transform duration-300 ease-brand group-hover:translate-x-3">
                        {s.name}
                      </span>
                    </span>
                  </span>
                  <span className="svc-fade max-w-[34ch] text-ink-muted">{s.line}</span>
                  <Arrow className="svc-fade hidden size-5 text-ink-muted transition group-hover:text-amber md:block" />
                </Link>
              </li>
            ))}
          </ul>
          </HoverReel>
        </Container>
      </section>

      {/* WORK — a film strip that slides sideways as you scroll */}
      <section className="bg-ground-deep">
        <Container className="flex flex-wrap items-end justify-between gap-8 pt-26 md:pt-42">
          <SectionIntro tag="The reel" title="Every format, one studio." motion="rise" />
          <div data-reveal="up">
            <TextLink href="/work">See the work</TextLink>
          </div>
        </Container>
        <div className="pb-20 pt-12 lg:pb-0 lg:pt-0">
          <WorkReel items={work} />
        </div>
      </section>

      {/* WHO WE WORK WITH — converge */}
      <section className="bg-ground-deep">
        <Container className="py-26 md:py-42">
          <SectionIntro
            tag="Who we work with"
            title="Made for teams that need more video than a shoot can give them."
            motion="converge"
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <div
                key={a.name}
                data-reveal="card"
                style={vars({ "--i": i, "--cx": i - (audiences.length - 1) / 2, "--cx-sm": i % 2 ? 1 : -1 })}
                className="cv-card border border-line bg-ground-deep p-8"
              >
                <span className="font-mono text-[12px] text-ink-muted">{pad(i + 1)}</span>
                <h3 className="mt-8 font-display text-title">{a.name}</h3>
                <p className="mt-4 text-ink-muted">{a.line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FREE TOOLS */}
      <section className="relative overflow-hidden">
        <Container className="py-26 md:py-42">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionIntro
              tag="Free tools"
              title="Try it before you talk to anyone."
              lead="Price your video, see concepts storyboarded, or get a free clip of your product. No sign-up to start."
              motion="converge"
            />
            <div data-reveal="up">
              <TextLink href="/tools">All free tools</TextLink>
            </div>
          </div>
          <div className="mt-14 md:mt-20">
            <ToolCards compact />
          </div>
        </Container>
      </section>

      {/* HOW WE WORK — timeline */}
      <section className="theme-light">
        <Container className="py-26 md:py-42">
          <SectionIntro tag="How we work" title="From brief to final cut." motion="wipe" />
          <div data-reveal="timeline" className="tl relative mt-16 md:mt-20">
            <span aria-hidden className="tl-track" />
            <span aria-hidden className="tl-line" />
            <ol className="grid gap-y-12 lg:grid-cols-5 lg:gap-y-0">
              {steps.map((step, i) => (
                <li key={step.name} data-reveal="step" style={vars({ "--i": i })} className="tl-step relative pl-10 lg:pl-0 lg:pr-6 lg:pt-12">
                  <span aria-hidden className="tl-dot" />
                  <div className="tl-body">
                    <span className="font-mono text-[13px] text-amber-text">{pad(i + 1)}</span>
                    <h3 className="mt-3 font-display text-title lg:mt-5">{step.name}</h3>
                    <p className="mt-3 text-ink-muted">{step.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ENGINEERING — decode + rings */}
      <section>
        <Container className="py-26 md:py-42">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <AnimatedLogo
              trigger="inView"
              letters={false}
              className="h-28 w-auto shrink-0 lg:order-2 lg:-mt-4 lg:h-[300px]"
            />
            <SectionIntro
              tag="Engineering"
              title="We also build the AI behind the work."
              lead="The same team ships software: AI agents, apps and the systems that keep them running."
              motion="scramble"
              className="lg:order-1"
            />
          </div>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-5">
            {engineeringServices.map((e, i) => (
              <div key={e.name} data-reveal="scan" style={vars({ "--i": i })} className="relative pt-5">
                <span aria-hidden className="scan" />
                <div className="scan-body">
                  <h3 className="text-lg font-medium">{e.name}</h3>
                  <p className="mt-2 text-ink-muted">{e.line}</p>
                </div>
              </div>
            ))}
          </div>
          <div data-reveal="up" className="mt-14">
            <TextLink href="/services#engineering">Engineering services</TextLink>
          </div>
        </Container>
      </section>

      {/* CLOSING — the drop */}
      <section className="border-t border-line">
        <Container className="py-26 md:py-42">
          <div data-reveal="up">
            <Tag marker>Start a project</Tag>
          </div>
          <h2 data-reveal="lines" className="mt-8 font-display text-display-l">
            <span className="ln">
              <span style={vars({ "--i": 0 })}>Got an idea?</span>
            </span>
            <span className="ln ln-inline">
              <span style={vars({ "--i": 1 })}>Let&apos;s film it</span>
            </span>
            <span className="drop">
              .
              <span aria-hidden className="ripple">
                <i />
                <i />
                <i />
              </span>
            </span>
          </h2>
          <div data-reveal="up" style={vars({ "--i": 2 })} className="mt-14 flex flex-wrap items-center gap-x-12 gap-y-6">
            <a href={`mailto:${contact.email}`} className="relative pb-1 text-lead">
              {contact.email}
              <span aria-hidden className="draw-underline" />
            </a>
            <a href={contact.whatsappHref} className="text-lead text-ink-muted hover:text-ink">
              WhatsApp {contact.phoneDisplay}
            </a>
            <ButtonLink href="/tools/brief">Get an instant estimate</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Book a call</ButtonLink>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
