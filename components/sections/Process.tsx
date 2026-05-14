"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";

type Step = {
  number: string;
  title: string;
  timeframe: string;
  description: string;
  deliverables: [string, string, string];
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Audit",
    timeframe: "Week 1",
    description:
      "We tear apart your funnel, ads, store, and analytics. You get a 30-page document with everything broken and how we'll fix it.",
    deliverables: ["Audit doc", "Loom walkthrough", "Priority matrix"],
  },
  {
    number: "02",
    title: "Strategy",
    timeframe: "Week 2",
    description:
      "We build a 90-day roadmap with revenue targets, creative themes, and weekly milestones. You sign off before we spend a rupee.",
    deliverables: ["90-day roadmap", "Budget plan", "KPI tree"],
  },
  {
    number: "03",
    title: "Build",
    timeframe: "Week 3–4",
    description:
      "Landing pages, ad creatives, Shopify changes, email flows. Everything launched and instrumented before week 5.",
    deliverables: ["Live campaigns", "Updated store", "Tracking setup"],
  },
  {
    number: "04",
    title: "Scale",
    timeframe: "Month 2",
    description:
      "Once we see signal, we scale spend, double down on winning creative, and kill what doesn't work. Weekly reviews, not monthly.",
    deliverables: ["Weekly reports", "Live dashboard", "Creative pipeline"],
  },
  {
    number: "05",
    title: "Compound",
    timeframe: "Ongoing",
    description:
      "SEO, organic, retention. The work that pays back over 12+ months while paid scales.",
    deliverables: ["Content calendar", "Email flows", "Quarterly reviews"],
  },
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Process() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".process-step", { opacity: 1, y: 0 });
        gsap.set(".process-numeral", { opacity: 1, scale: 1 });
        gsap.set(".process-line-x", { scaleX: 1 });
        gsap.set(".process-line-y", { scaleY: 1 });
        return;
      }

      const trigger = {
        trigger: rootRef.current,
        start: "top 75%",
        once: true,
      } as const;

      gsap.fromTo(
        ".process-line-x",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          transformOrigin: "0% 50%",
          scrollTrigger: trigger,
        },
      );
      gsap.fromTo(
        ".process-line-y",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power3.out",
          transformOrigin: "50% 0%",
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".process-step",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".process-numeral",
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          transformOrigin: "0% 50%",
          scrollTrigger: trigger,
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="process-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
          03 — How we work
        </p>

        <h2
          id="process-heading"
          className="mt-6 font-display font-normal text-ink text-balance max-w-[20ch]"
          style={{
            fontSize: "clamp(2rem, 4vw, 3.75rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
          }}
        >
          {"A process built around "}
          <em className="italic">outcomes</em>
          {", not retainers."}
        </h2>

        <div className="relative mt-16 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-8 lg:gap-x-6">
          {/* Desktop horizontal connecting line */}
          <span
            aria-hidden
            className="process-line-x hidden lg:block absolute top-[5px] left-0 right-0 h-px bg-bone"
          />
          {/* Mobile vertical connecting line */}
          <span
            aria-hidden
            className="process-line-y block md:hidden absolute top-2 left-[5px] bottom-0 w-px bg-bone"
          />

          {STEPS.map((step) => (
            <article
              key={step.number}
              className="process-step relative pt-6 md:pt-8 opacity-0"
            >
              {/* Ink dot — sits on the line */}
              <span
                aria-hidden
                className="absolute top-0 left-0 block w-3 h-3 bg-ink rounded-full"
              />

              {/* Inner content (indented on mobile for line clearance) */}
              <div className="pl-6 md:pl-0 relative">
                {/* Big faded numeral */}
                <span
                  aria-hidden
                  className="process-numeral absolute -top-3 left-0 font-display font-normal leading-none text-ink/15 text-[80px] pointer-events-none select-none"
                >
                  {step.number}
                </span>

                <h3 className="relative z-10 font-display font-semibold leading-[1.1] tracking-tight text-ink text-[24px]">
                  {step.title}
                </h3>

                <div className="relative z-10 mt-2 inline-flex border border-bone py-1 px-2 font-mono text-[10px] uppercase tracking-[0.04em] text-ink/60">
                  {step.timeframe}
                </div>

                <p className="relative z-10 mt-4 font-body text-[14px] leading-[1.5] text-ink/75 max-w-[36ch]">
                  {step.description}
                </p>

                <ul className="relative z-10 mt-4 space-y-1 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/60">
                  {step.deliverables.map((d) => (
                    <li key={d}>
                      <span aria-hidden>→ </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
