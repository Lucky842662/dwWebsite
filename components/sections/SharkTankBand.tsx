"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

type Line = { text: string; italic?: boolean };
const H2_LINES: Line[] = [
  { text: "From DTC startup to" },
  { text: "Shark Tank India", italic: true },
  { text: "— in 7 months." },
];

type Stat = {
  final: number;
  format: (v: number) => string;
  label: string;
};

const STATS: Stat[] = [
  {
    final: 4.2,
    format: (v) => `${v.toFixed(1)}×`,
    label: "Revenue lift",
  },
  {
    final: 62,
    format: (v) => `${Math.round(v)}%`,
    label: "AOV increase",
  },
  {
    final: 7,
    format: (v) => `${Math.round(v)} mo.`,
    label: "To Shark Tank",
  },
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function SharkTankBand() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".band-line .inner", { yPercent: 0 });
        gsap.set(".band-sub", { opacity: 1, y: 0 });
        gsap.set(".band-image", { opacity: 1, scale: 1 });
        return;
      }

      const trigger = {
        trigger: rootRef.current,
        start: "top 70%",
        once: true,
      } as const;

      gsap.fromTo(
        ".band-line .inner",
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".band-sub",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.5,
          ease: "power2.out",
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".band-image",
        { opacity: 0, scale: 1.08 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: trigger,
        },
      );

      const statEls = rootRef.current?.querySelectorAll<HTMLElement>(
        ".stat-number",
      );
      STATS.forEach((stat, i) => {
        const el = statEls?.[i];
        if (!el) return;
        const proxy = { value: 0 };
        el.textContent = stat.format(0);
        gsap.to(proxy, {
          value: stat.final,
          duration: 1.2,
          delay: 0.7,
          ease: "power2.out",
          onUpdate() {
            el.textContent = stat.format(proxy.value);
          },
          scrollTrigger: trigger,
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="shark-tank-band"
      aria-labelledby="shark-tank-headline"
      className="bg-ink text-paper py-20 md:py-32 px-6 md:px-12"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-12 gap-x-12 gap-y-12">
        {/* LEFT — cols 1-7 desktop, full width mobile, order 2 on mobile */}
        <div className="col-span-12 lg:col-span-7 order-2 lg:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
            ★ Flagship Case Study
          </p>

          <h2
            id="shark-tank-headline"
            className="mt-6 font-display font-normal text-paper"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.025em",
            }}
          >
            {H2_LINES.map((line, i) => (
              <span
                key={i}
                className="band-line block overflow-hidden"
              >
                <span className="inner inline-block translate-y-full">
                  {line.italic ? (
                    <em className="italic">{line.text}</em>
                  ) : (
                    line.text
                  )}
                </span>
              </span>
            ))}
          </h2>

          <p
            className="band-sub mt-6 font-body text-[18px] leading-[1.55] text-paper/70 opacity-0"
            style={{ maxWidth: "48ch" }}
          >
            {`We partnered with Ekatra on the growth journey that led to their Shark Tank India feature. Performance ads, Shopify rebuild, full-funnel content.`}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p
                  className="stat-number font-display font-normal text-paper leading-none tracking-[-0.02em] text-[36px] md:text-[56px]"
                  aria-label={`${stat.format(stat.final)} ${stat.label}`}
                >
                  {stat.format(stat.final)}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.04em] text-paper/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/work/ekatra-shark-tank-india"
            className="group/cta mt-10 inline-flex items-center pb-1 border-b border-paper text-paper transition-colors duration-200 ease-out hover:text-accent hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Read the full case study
            <span
              aria-hidden
              className="ml-1 inline-block transition-transform duration-200 ease-out group-hover/cta:translate-x-[6px]"
            >
              →
            </span>
          </Link>
        </div>

        {/* RIGHT — cols 8-12 desktop, full width on mobile, order 1 on mobile */}
        <div className="col-span-12 lg:col-span-5 order-1 lg:order-2">
          <div className="group relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136"
              alt="[REAL-PHOTO-NEEDED: Ekatra product hero or Shark Tank India screenshot]"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="band-image object-cover grayscale transition-[filter] duration-[800ms] ease-out group-hover:grayscale-0 opacity-0"
              priority={false}
            />
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.04em] text-paper/60">
            Ekatra — featured on Shark Tank India, Season 3
          </p>
        </div>
      </div>
    </section>
  );
}
