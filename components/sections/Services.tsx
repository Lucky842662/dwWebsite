"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";

const ICON_PROPS = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function SeoIcon() {
  return (
    <svg width="48" height="48" {...ICON_PROPS}>
      <circle cx="20" cy="20" r="12" />
      <line x1="29" y1="29" x2="40" y2="40" />
      <line x1="20" y1="26" x2="20" y2="14" />
      <polyline points="15,19 20,14 25,19" />
    </svg>
  );
}

function PerformanceIcon() {
  return (
    <svg width="48" height="48" {...ICON_PROPS}>
      <circle cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="11" />
      <circle cx="24" cy="24" r="4" />
      <line x1="40" y1="8" x2="22" y2="26" />
      <polyline points="32,8 40,8 40,16" />
    </svg>
  );
}

function SocialIcon() {
  return (
    <svg width="48" height="48" {...ICON_PROPS}>
      <path d="M8 14 Q 8 10 12 10 L 36 10 Q 40 10 40 14 L 40 30 Q 40 34 36 34 L 24 34 L 16 42 L 16 34 L 12 34 Q 8 34 8 30 Z" />
      <circle cx="18" cy="22" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="24" cy="22" r="1.6" fill="currentColor" stroke="none" />
      <path
        d="M28.4 21 Q 30 19.4 31.6 21 Q 33.2 22.6 31.6 24.2 L 30 25.8 L 28.4 24.2 Q 26.8 22.6 28.4 21 Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function WebDevIcon() {
  return (
    <svg width="48" height="48" {...ICON_PROPS}>
      <polyline points="18,14 8,24 18,34" />
      <line x1="22" y1="38" x2="26" y2="10" />
      <polyline points="30,14 40,24 30,34" />
    </svg>
  );
}

function ShopifyIcon() {
  return (
    <svg width="48" height="48" {...ICON_PROPS}>
      <path d="M10 16 L 12 42 L 36 42 L 38 16 Z" />
      <path d="M18 16 L 18 12 Q 18 6 24 6 Q 30 6 30 12 L 30 16" />
      <polyline
        points="26,18 18,30 24,30 22,40"
        fill="currentColor"
        stroke="currentColor"
      />
    </svg>
  );
}

// Slugs shown on the homepage (in display order). App Development exists in
// the data but is intentionally omitted here — the offset 3+2 grid is built
// around exactly 5 cards.
const HOMEPAGE_SLUGS = [
  "seo",
  "performance-marketing",
  "social-media",
  "web-development",
  "shopify",
] as const;

const ICONS_BY_SLUG: Record<(typeof HOMEPAGE_SLUGS)[number], React.ComponentType> = {
  "seo": SeoIcon,
  "performance-marketing": PerformanceIcon,
  "social-media": SocialIcon,
  "web-development": WebDevIcon,
  "shopify": ShopifyIcon,
};

// Static class strings so Tailwind JIT picks them up.
const CARD_POSITIONS = [
  "md:col-span-6 lg:col-span-4 lg:col-start-1",
  "md:col-span-6 lg:col-span-4 lg:col-start-5",
  "md:col-span-6 lg:col-span-4 lg:col-start-9",
  "md:col-span-6 lg:col-span-4 lg:col-start-3",
  "md:col-span-6 lg:col-span-4 lg:col-start-7",
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Services() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".service-card", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="services-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <p className="text-center font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
          02 — What we do
        </p>

        <div className="mt-6 grid grid-cols-12 gap-6">
          <h2
            id="services-heading"
            className="col-span-12 md:col-span-8 font-display font-normal text-ink text-balance"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.75rem)",
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
            }}
          >
            {"Five things. Done "}
            <em className="italic">obsessively</em>
            {" well."}
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16">
          {HOMEPAGE_SLUGS.map((slug) => SERVICES.find((s) => s.slug === slug)!).map((svc, i) => {
            const Icon = ICONS_BY_SLUG[svc.slug as (typeof HOMEPAGE_SLUGS)[number]];
            return (
              <article
                key={svc.slug}
                className={cn(
                  "service-card group relative col-span-12 opacity-0",
                  "border-t border-ink pt-8 pb-12",
                  CARD_POSITIONS[i],
                )}
              >
                <span
                  aria-hidden
                  className="absolute -top-px left-0 right-0 h-[2px] bg-accent origin-left scale-x-0 transition-transform duration-[400ms] ease-out group-hover:scale-x-100"
                />

                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
                  {svc.number} / {svc.shortName}
                </p>

                <div className="mt-6 inline-block transition-transform duration-300 ease-out group-hover:-translate-y-2 text-ink">
                  <Icon />
                </div>

                <h3 className="mt-6 font-display font-semibold text-[28px] tracking-tight leading-[1.1] text-ink">
                  {svc.title}
                </h3>

                <p className="mt-2 font-body text-[16px] leading-[1.5] text-ink/75 max-w-[34ch]">
                  {svc.outcome}
                </p>

                <Link
                  href={`/services/${svc.slug}`}
                  className="mt-6 inline-flex items-center font-body text-[14px] text-ink underline underline-offset-4 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  Learn more
                  <span
                    aria-hidden
                    className="ml-1 inline-block transition-transform duration-300 ease-out group-hover:translate-x-[6px]"
                  >
                    →
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
