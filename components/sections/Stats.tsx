"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Stat = {
  final: number;
  format: (v: number) => string;
  label: string;
  accent?: boolean;
};

const STATS: Stat[] = [
  {
    final: 50,
    format: (v) => `${Math.round(v)}+`,
    label: "D2C Brands Served",
  },
  {
    final: 100,
    format: (v) => `${Math.round(v)}+`,
    label: "Projects Shipped",
  },
  {
    final: 12,
    format: (v) => `₹${Math.round(v)}cr+`,
    label: "Ad Spend Managed in 2024",
  },
  {
    final: 1,
    format: (v) => `${Math.round(v)}`,
    label: "Shark Tank India Alum (so far)",
    accent: true,
  },
];

const CELL_BORDERS = [
  // Cell 1: right + bottom on 2×2; right only on 4-col desktop
  "border-r border-b lg:border-b-0",
  // Cell 2: bottom on 2×2; right on 4-col desktop
  "border-b lg:border-b-0 lg:border-r",
  // Cell 3: right on both layouts
  "border-r",
  // Cell 4: no borders
  "",
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Stats() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const numbers = root.querySelectorAll<HTMLElement>("[data-stat-number]");
      const stat4Cell = root.querySelector<HTMLElement>("[data-stat-cell='3']");
      const stat4Number = numbers[3];

      if (reduced()) {
        // Final state — values from JSX remain, just make the cell visible.
        if (stat4Cell) gsap.set(stat4Cell, { opacity: 1 });
        return;
      }

      const trigger = {
        trigger: root,
        start: "top 80%",
        once: true,
      } as const;

      // Stats 1–3 count-up
      for (let i = 0; i < 3; i++) {
        const el = numbers[i];
        const stat = STATS[i];
        if (!el || !stat) continue;
        const proxy = { value: 0 };
        el.textContent = stat.format(0);
        gsap.to(proxy, {
          value: stat.final,
          duration: 1.4,
          ease: "power2.out",
          onUpdate() {
            el.textContent = stat.format(proxy.value);
          },
          scrollTrigger: trigger,
        });
      }

      // Stat 4: fade in, then scale pulse 1 → 1.15 → 1 over 0.6s
      if (stat4Cell && stat4Number) {
        const tl = gsap.timeline({ scrollTrigger: trigger });
        tl.fromTo(
          stat4Cell,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out" },
        );
        tl.fromTo(
          stat4Number,
          { scale: 1 },
          {
            scale: 1.15,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut",
            transformOrigin: "50% 50%",
          },
          ">-0.05",
        );
      }
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-label="Studio by the numbers"
      className="bg-ink text-paper py-16 md:py-24 section-contain"
    >
      <div className="max-w-container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-stat-cell={i}
              className={cn(
                "py-10 md:py-12 px-4 md:px-6 text-center border-paper/15",
                CELL_BORDERS[i],
                stat.accent && i === 3 ? "opacity-0" : "",
              )}
            >
              <p
                data-stat-number
                aria-label={`${stat.format(stat.final)} ${stat.label}`}
                className={cn(
                  "font-display font-normal leading-none tracking-[-0.02em] inline-block",
                  "text-[clamp(2.5rem,10vw,4rem)] lg:text-[clamp(3.5rem,8vw,6rem)]",
                  stat.accent ? "text-accent" : "text-paper",
                )}
              >
                {stat.format(stat.final)}
              </p>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.06em] text-paper/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
