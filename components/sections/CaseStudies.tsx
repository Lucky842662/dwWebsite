"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type CaseStudy = {
  brand: string;
  category: string;
  result: string;
  featured?: boolean;
  badge?: string;
  tagline?: string;
  stats?: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
};

const CASES: CaseStudy[] = [
  {
    brand: "Ekatra",
    category: "Shark Tank India Featured",
    result: "From kitchen experiment to national TV in 7 months",
    featured: true,
    badge: "★ Shark Tank India Featured",
    tagline: "From kitchen experiment to national TV in 7 months",
    stats: "4.2× revenue · 62% AOV · 7 months",
    imageSrc: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136",
    imageAlt:
      "[REAL-PHOTO-NEEDED: Ekatra brand hero or Shark Tank India screenshot]",
    href: "/work/ekatra-shark-tank-india",
  },
  {
    brand: "Northern Store",
    category: "Performance Marketing",
    result: "₹0 → ₹2cr ARR in 11 months",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    imageAlt: "[REAL-PHOTO-NEEDED: Northern Store brand or dashboard photo]",
    href: "/work",
  },
  {
    brand: "Kava & Co",
    category: "Shopify Rebuild",
    result: "Conversion rate 1.2% → 3.8%",
    imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    imageAlt: "[REAL-PHOTO-NEEDED: Kava & Co product or storefront photo]",
    href: "/work",
  },
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function CaseCard({ data }: { data: CaseStudy }) {
  const isFeatured = !!data.featured;
  return (
    <Link
      href={data.href}
      aria-label={`Case study: ${data.brand} — ${data.result}`}
      className={cn(
        "case-card group relative block overflow-hidden opacity-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        isFeatured
          ? "md:col-span-2 aspect-[4/3] md:aspect-[16/9]"
          : "aspect-[4/5]",
      )}
    >
      <Image
        src={data.imageSrc}
        alt={data.imageAlt}
        fill
        sizes={
          isFeatured
            ? "(max-width: 1280px) 100vw, 1280px"
            : "(max-width: 768px) 100vw, 50vw"
        }
        className="object-cover grayscale transition-[filter] duration-[600ms] ease-out group-hover:grayscale-0"
      />

      {/* Readability gradient (functional, not decorative) */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/70 via-ink/30 to-ink/0 pointer-events-none"
      />

      {/* Bottom 2px ink line on hover */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink scale-x-0 origin-left transition-transform duration-[250ms] ease-out group-hover:scale-x-100 z-10 pointer-events-none"
      />

      {/* Overlay content */}
      <div
        className={cn(
          "absolute left-0 right-0 bottom-0 transition-transform duration-300 ease-out group-hover:-translate-y-2",
          isFeatured ? "p-6 md:p-10" : "p-6 md:p-8",
        )}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-paper">
          {isFeatured ? data.badge : data.category}
        </p>

        <h3
          className={cn(
            "mt-3 font-display font-semibold text-paper leading-none tracking-tight",
            isFeatured ? "text-[32px] md:text-[40px]" : "text-[26px] md:text-[28px]",
          )}
        >
          {data.brand}
        </h3>

        {isFeatured ? (
          <>
            <p className="mt-2 font-body text-[16px] leading-[1.4] text-paper/80 max-w-[40ch]">
              {data.tagline}
            </p>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.04em] text-paper/80">
              {data.stats}
            </p>
          </>
        ) : (
          <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.04em] text-paper/80">
            {data.result}
          </p>
        )}
      </div>
    </Link>
  );
}

export function CaseStudies() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".case-card", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".case-card",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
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
      aria-labelledby="cases-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              04 — Selected work
            </p>
            <h2
              id="cases-heading"
              className="mt-6 font-display font-normal text-ink text-balance"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.75rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
              }}
            >
              {"Numbers, not "}
              <em className="italic">narratives</em>
              {"."}
            </h2>
          </div>

          <Link
            href="/work"
            className="group/cta self-start md:self-auto inline-flex items-center font-body text-[14px] font-medium text-ink underline underline-offset-4 transition-colors duration-200 ease-out hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            View all work
            <span
              aria-hidden
              className="ml-1 inline-block transition-transform duration-200 ease-out group-hover/cta:translate-x-[6px]"
            >
              →
            </span>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {CASES.map((c) => (
            <CaseCard key={c.brand} data={c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
