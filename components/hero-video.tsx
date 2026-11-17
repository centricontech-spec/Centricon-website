"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery, useSaveData } from "@/lib/hooks";

export type HeroClip = {
  desktopMp4: string;
  desktopWebm?: string;
  mobileMp4: string;
  posterDesktop: string;
  posterMobile: string;
};

type Props = {
  clips: Record<string, HeroClip>;
  /** id of the clip to show */
  active: string;
  /** id of the clip whose poster paints first (the LCP image) */
  initial: string;
  /** false when the hero is off screen or the tab is hidden */
  playing: boolean;
};

/**
 * Full-bleed background loops. The first poster paints immediately; each video fades in once it is
 * actually playing. Switching `active` crossfades to another clip (only the current and previous clip
 * are ever mounted). Phones get the vertical cut; reduced motion or data-saver keeps the poster only.
 */
export function HeroBackground({ clips, active, initial, playing }: Props) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const mobile = useMediaQuery("(max-width: 767px)");
  const saveData = useSaveData();
  const variant: "desktop" | "mobile" | null = reduced || saveData ? null : mobile ? "mobile" : "desktop";

  const [mounted, setMounted] = useState<string[]>([active]);
  const [ready, setReady] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState(active);
  const videos = useRef<Record<string, HTMLVideoElement | null>>({});

  // Mount a newly requested clip (keeping only the previous one for the crossfade)…
  if (!mounted.includes(active)) setMounted([...mounted.slice(-1), active]);
  // …and switch to it once it is actually playing, so there is never a black frame.
  if (ready[active] && shown !== active) setShown(active);

  useEffect(() => {
    for (const [id, video] of Object.entries(videos.current)) {
      if (!video) continue;
      if (id === active && playing) video.play().catch(() => {});
      else if (id !== shown) video.pause();
    }
  }, [active, shown, playing, mounted, variant]);

  const first = clips[initial];

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-ground-deep">
      <picture>
        <source media="(max-width: 767px)" srcSet={first.posterMobile} />
        <Image src={first.posterDesktop} alt="" fill priority sizes="100vw" className="object-cover" />
      </picture>
      {variant &&
        mounted.map((id) => {
          const clip = clips[id];
          if (!clip) return null;
          return (
            <video
              key={`${variant}-${id}`}
              ref={(el) => {
                videos.current[id] = el;
              }}
              muted
              loop
              playsInline
              preload="auto"
              poster={variant === "mobile" ? clip.posterMobile : clip.posterDesktop}
              onPlaying={() => setReady((r) => (r[id] ? r : { ...r, [id]: true }))}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ease-brand ${
                id === shown && ready[id] ? "opacity-100" : "opacity-0"
              }`}
            >
              {variant === "desktop" && clip.desktopWebm && <source src={clip.desktopWebm} type="video/webm" />}
              <source src={variant === "mobile" ? clip.mobileMp4 : clip.desktopMp4} type="video/mp4" />
            </video>
          );
        })}
      {/* Top fade keeps the white nav readable over the grey softbox area of the footage. */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ground-deep/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ground/90 to-transparent" />
    </div>
  );
}
