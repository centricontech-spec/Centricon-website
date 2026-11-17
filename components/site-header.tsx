"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-brand ${scrolled || open ? "border-b border-line bg-ground/95 backdrop-blur" : "border-b border-transparent"
        }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 md:h-[88px] md:px-10">
        <Link href="/" aria-label="Centricon home" onClick={() => setOpen(false)}>
          <Image
            src="/brand/centricon-lockup-horizontal-on-dark.svg"
            alt="Centricon"
            width={140}
            height={100}
            priority
            unoptimized
            data-site-logo=""
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav
            .filter((item) => item.href !== "/contact")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="nav-link relative text-base font-medium text-ink/80 transition-colors hover:text-ink aria-[current=page]:text-ink"
              >
                {item.label}
              </Link>
            ))}
          <Link
            href="/tools/brief"
            className="btn inline-flex h-11 items-center gap-2.5 rounded-full border border-line-strong px-5 font-medium hover:border-amber"
          >
            <span aria-hidden className="pulse-dot size-2 rounded-full bg-amber" />
            Free estimate
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 items-center px-2 font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu h-[calc(100dvh-5rem)] overflow-y-auto bg-ground px-4 pb-10 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-2 pt-6">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ "--i": i } as React.CSSProperties}
                className="mobile-link border-b border-line py-4 font-display text-display-m"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/tools/brief"
              onClick={() => setOpen(false)}
              className="mobile-link mt-8 inline-flex h-12 w-fit items-center gap-2.5 rounded-full bg-amber px-7 font-medium text-on-amber"
              style={{ "--i": nav.length } as React.CSSProperties}
            >
              Get a free estimate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
