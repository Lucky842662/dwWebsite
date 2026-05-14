// "use client"

// import { useRef } from "react";
// import { gsap, useGSAP } from "@/lib/gsap";
// import { Container } from "@/components/ui/Container";

// const H2_LINES = [
//   "You're spending on ads",
//   "that don't convert,",
//   "and your store loads",
//   "like it's 2018.",
// ];

// function reduced() {
//   return (
//     typeof window !== "undefined" &&
//     window.matchMedia("(prefers-reduced-motion: reduce)").matches
//   );
// }

// export function Problem() {
//   const rootRef = useRef<HTMLElement | null>(null);

//   useGSAP(
//     () => {
//       if (reduced()) {
//         gsap.set(".problem-line .inner", { yPercent: 0, opacity: 1 });
//         gsap.set(".problem-sub", { opacity: 1, y: 0 });
//         gsap.set(".problem-bar", { scaleY: 1 });
//         return;
//       }

//       const trigger = {
//         trigger: rootRef.current,
//         start: "top 85%",
//         once: true,
//       } as const;

//       // Heading lines — slide up from below their clipped container.
//       gsap.fromTo(
//         ".problem-line .inner",
//         { yPercent: 100 },
//         {
//           yPercent: 0,
//           duration: 0.8,
//           ease: "power3.out",
//           stagger: 0.1,
//           scrollTrigger: trigger,
//         },
//       );

//       gsap.fromTo(
//         ".problem-sub",
//         { opacity: 0, y: 16 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 0.5,
//           delay: 0.4,
//           ease: "power2.out",
//           scrollTrigger: trigger,
//         },
//       );

//       gsap.fromTo(
//         ".problem-bar",
//         { scaleY: 0 },
//         {
//           scaleY: 1,
//           duration: 0.8,
//           ease: "power3.out",
//           transformOrigin: "50% 100%",
//           scrollTrigger: trigger,
//         },
//       );

//       // Safety fallback: if ScrollTrigger hasn't fired within 1.2s (e.g. section
//       // already in view on load, or ST not registered), force-reveal everything.
//       const fallback = window.setTimeout(() => {
//         const firstInner = document.querySelector(
//           ".problem-line .inner",
//         ) as HTMLElement | null;
//         if (firstInner) {
//           const transform = window.getComputedStyle(firstInner).transform;
//           // Still translated → reveal manually.
//           if (transform && transform !== "none" && transform.includes("matrix")) {
//             gsap.to(".problem-line .inner", {
//               yPercent: 0,
//               duration: 0.8,
//               ease: "power3.out",
//               stagger: 0.1,
//             });
//             gsap.to(".problem-sub", {
//               opacity: 1,
//               y: 0,
//               duration: 0.5,
//               ease: "power2.out",
//             });
//             gsap.to(".problem-bar", {
//               scaleY: 1,
//               duration: 0.8,
//               ease: "power3.out",
//               transformOrigin: "50% 100%",
//             });
//           }
//         }
//       }, 1200);

//       return () => window.clearTimeout(fallback);
//     },
//     { scope: rootRef },
//   );

//   return (
//     <section
//       ref={rootRef}
//       aria-labelledby="problem-heading"
//       className="bg-paper py-20 md:py-32"
//     >
//       <Container>
//         <div className="grid grid-cols-12 gap-6">
//           {/* Content — cols 2-8 desktop, full width mobile */}
//           <div className="col-span-12 md:col-span-7 md:col-start-2">
//             <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
//               01 — The Problem
//             </p>

//             <h2
//               id="problem-heading"
//               className="mt-4 font-display italic font-normal text-ink"
//               style={{
//                 fontSize: "clamp(2rem, 4vw, 3.75rem)",
//                 lineHeight: 1.05,
//                 letterSpacing: "-0.02em",
//                 maxWidth: "18ch",
//               }}
//             >
//               {H2_LINES.map((line, i) => (
//                 <span
//                   key={i}
//                   className="problem-line block overflow-hidden"
//                   // pb gives descenders (g, y, p) room so overflow-hidden
//                   // doesn't clip them when the line settles.
//                   style={{ paddingBottom: "0.08em" }}
//                 >
//                   <span
//                     className="inner inline-block"
//                     // Initial state owned by GSAP via fromTo (yPercent: 100).
//                     // No CSS translate here — that was causing the lines to
//                     // stay hidden when ScrollTrigger didn't fire.
//                     style={{ willChange: "transform" }}
//                   >
//                     {line}
//                   </span>
//                 </span>
//               ))}
//             </h2>

//             <p
//               className="problem-sub mt-6 font-body text-[17px] leading-[1.55] text-ink/75 opacity-0"
//               style={{ maxWidth: "56ch" }}
//             >
//               {`Most D2C founders we meet are flying blind — guessing at creative, paying agencies for reports they don't read. We do the opposite: weekly outcomes, full transparency, one team.`}
//             </p>
//           </div>

//           {/* Vertical accent bar + rotated label — cols 10-12, desktop only */}
//           <div className="hidden md:flex md:col-span-3 md:col-start-10 justify-end items-start gap-4">
//             <span
//               aria-hidden
//               className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60 whitespace-nowrap"
//               style={{
//                 writingMode: "vertical-rl",
//                 transform: "rotate(180deg)",
//               }}
//             >
//               01 / The Problem
//             </span>
//             <span
//               aria-hidden
//               className="problem-bar block w-1 bg-accent"
//               style={{
//                 height: "240px",
//                 transform: "scaleY(0)",
//                 transformOrigin: "50% 100%",
//               }}
//             />
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }

"use client"

import { useRef, useState, useCallback, useEffect } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";

const H2_LINES = [
  "You're spending on ads",
  "that don't convert,",
  "and your store loads",
  "like it's 2018.",
];

type Slide = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

const SLIDES: Slide[] = [
  {
    id: "ads",
    index: "01",
    kicker: "Wasted Spend",
    title: "Ads that don't convert.",
    body: "You're pouring budget into creative that looks fine in the boardroom and dies in the feed. We rebuild the funnel from the hook out — measured weekly, not quarterly.",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    alt: "Analytics dashboard with declining conversion graph",
  },
  {
    id: "speed",
    index: "02",
    kicker: "Slow Storefront",
    title: "A store that loads like 2018.",
    body: "Every additional second of load time costs you 7% of conversions. Most D2C stores ship bloated themes, blocking scripts, and lazy image strategies. We strip it back.",
    image:
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1200&q=80",
    alt: "Loading spinner on a laptop screen",
  },
  {
    id: "data",
    index: "03",
    kicker: "Blind Decisions",
    title: "Reports nobody reads.",
    body: "Your agency sends a 40-slide deck every Monday. Half the numbers contradict each other. We send one page — what moved, what didn't, what we're doing about it.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    alt: "Stack of printed analytics reports on a desk",
  },
  {
    id: "team",
    index: "04",
    kicker: "Fragmented Team",
    title: "Five vendors, zero ownership.",
    body: "Creative, media, dev, CRO, email — each pointing at the other when growth stalls. One team owns the outcome here. One Slack channel. One number that matters.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    alt: "Team collaborating around a single table",
  },
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Problem() {
  const rootRef = useRef<HTMLElement | null>(null);
  const slideContentRef = useRef<HTMLDivElement | null>(null);
  const slideImageRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".problem-line .inner", { yPercent: 0, opacity: 1 });
        gsap.set(".problem-sub", { opacity: 1, y: 0 });
        gsap.set(".problem-bar", { scaleY: 1 });
        gsap.set(".slideshow-reveal", { opacity: 1, y: 0 });
        return;
      }

      const trigger = {
        trigger: rootRef.current,
        start: "top 85%",
        once: true,
      } as const;

      // Heading lines — slide up from below their clipped container.
      gsap.fromTo(
        ".problem-line .inner",
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".problem-sub",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.4,
          ease: "power2.out",
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".problem-bar",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.8,
          ease: "power3.out",
          transformOrigin: "50% 100%",
          scrollTrigger: trigger,
        },
      );

      // Slideshow entrance — reveals on its own scroll trigger
      gsap.fromTo(
        ".slideshow-reveal",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".slideshow-root",
            start: "top 80%",
            once: true,
          },
        },
      );

      // Safety fallback: if ScrollTrigger hasn't fired within 1.2s (e.g. section
      // already in view on load, or ST not registered), force-reveal everything.
      const fallback = window.setTimeout(() => {
        const firstInner = document.querySelector(
          ".problem-line .inner",
        ) as HTMLElement | null;
        if (firstInner) {
          const transform = window.getComputedStyle(firstInner).transform;
          // Still translated → reveal manually.
          if (transform && transform !== "none" && transform.includes("matrix")) {
            gsap.to(".problem-line .inner", {
              yPercent: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.1,
            });
            gsap.to(".problem-sub", {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
            });
            gsap.to(".problem-bar", {
              scaleY: 1,
              duration: 0.8,
              ease: "power3.out",
              transformOrigin: "50% 100%",
            });
            gsap.to(".slideshow-reveal", {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
            });
          }
        }
      }, 1200);

      return () => window.clearTimeout(fallback);
    },
    { scope: rootRef },
  );

  const goTo = useCallback(
    (next: number) => {
      if (isAnimating || next === active) return;
      const total = SLIDES.length;
      const target = (next + total) % total;

      if (reduced()) {
        setActive(target);
        return;
      }

      setIsAnimating(true);
      const direction = target > active || (target === 0 && active === total - 1) ? 1 : -1;

      const tl = gsap.timeline({
        onComplete: () => setIsAnimating(false),
      });

      // Out
      tl.to(slideImageRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.35,
        ease: "power2.in",
      }, 0);
      tl.to(slideContentRef.current, {
        opacity: 0,
        x: -16 * direction,
        duration: 0.3,
        ease: "power2.in",
      }, 0);

      // Swap
      tl.call(() => setActive(target));

      // In
      tl.fromTo(
        slideImageRef.current,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
      );
      tl.fromTo(
        slideContentRef.current,
        { opacity: 0, x: 16 * direction },
        { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" },
        "<",
      );
    },
    [active, isAnimating],
  );

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(active + 1);
      if (e.key === "ArrowLeft") goTo(active - 1);
    };
    const node = rootRef.current;
    node?.addEventListener("keydown", onKey);
    return () => node?.removeEventListener("keydown", onKey);
  }, [active, goTo]);

  const slide = SLIDES[active];

  return (
    <section
      ref={rootRef}
      aria-labelledby="problem-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-12 gap-6">
          {/* Content — cols 2-8 desktop, full width mobile */}
          <div className="col-span-12 md:col-span-7 md:col-start-2">
            <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              01 — The Problem
            </p>

            <h2
              id="problem-heading"
              className="mt-4 font-display italic font-normal text-ink"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.75rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                maxWidth: "18ch",
              }}
            >
              {H2_LINES.map((line, i) => (
                <span
                  key={i}
                  className="problem-line block overflow-hidden"
                  // pb gives descenders (g, y, p) room so overflow-hidden
                  // doesn't clip them when the line settles.
                  style={{ paddingBottom: "0.08em" }}
                >
                  <span
                    className="inner inline-block"
                    // Initial state owned by GSAP via fromTo (yPercent: 100).
                    // No CSS translate here — that was causing the lines to
                    // stay hidden when ScrollTrigger didn't fire.
                    style={{ willChange: "transform" }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <p
              className="problem-sub mt-6 font-body text-[17px] leading-[1.55] text-ink/75 opacity-0"
              style={{ maxWidth: "56ch" }}
            >
              {`Most D2C founders we meet are flying blind — guessing at creative, paying agencies for reports they don't read. We do the opposite: weekly outcomes, full transparency, one team.`}
            </p>
          </div>

          {/* Vertical accent bar + rotated label — cols 10-12, desktop only */}
          <div className="hidden md:flex md:col-span-3 md:col-start-10 justify-end items-start gap-4">
            <span
              aria-hidden
              className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60 whitespace-nowrap"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              01 / The Problem
            </span>
            <span
              aria-hidden
              className="problem-bar block w-1 bg-accent"
              style={{
                height: "240px",
                transform: "scaleY(0)",
                transformOrigin: "50% 100%",
              }}
            />
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────── */}
        {/* Slideshow — 4 slides, image + description, synced transitions */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div
          className="slideshow-root mt-20 md:mt-28"
          tabIndex={-1}
          aria-roledescription="carousel"
          aria-label="The four problems"
        >
          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Image — cols 1-7 desktop */}
            <div
              className="slideshow-reveal col-span-12 md:col-span-7 md:col-start-1 opacity-0"
            >
              <div
                ref={slideImageRef}
                className="relative w-full overflow-hidden bg-ink/5 will-change-transform"
                style={{ aspectRatio: "4 / 3" }}
                aria-live="polite"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                {/* Index badge over image — bottom-left */}
                <div
                  className="absolute bottom-0 left-0 bg-paper px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/70"
                  style={{ borderTop: "1px solid rgba(0,0,0,0.08)", borderRight: "1px solid rgba(0,0,0,0.08)" }}
                >
                  {slide.index} / {String(SLIDES.length).padStart(2, "0")}
                </div>
              </div>
            </div>

            {/* Description — cols 8-12 desktop */}
            <div className="slideshow-reveal col-span-12 md:col-span-5 md:col-start-8 opacity-0 flex flex-col justify-between">
              <div ref={slideContentRef} className="will-change-transform">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                  {slide.kicker}
                </p>
                <h3
                  className="mt-3 font-display italic font-normal text-ink"
                  style={{
                    fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {slide.title}
                </h3>
                <p
                  className="mt-5 font-body text-[16px] leading-[1.6] text-ink/75"
                >
                  {slide.body}
                </p>
              </div>

              {/* Controls — pinned to bottom of column on desktop */}
              <div className="mt-10 md:mt-0 flex items-center justify-between pt-6" style={{ borderTop: "1px solid rgba(0,0,0,0.12)" }}>
                {/* Dots / indices */}
                <div className="flex items-center gap-3">
                  {SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}: ${s.kicker}`}
                      aria-current={i === active}
                      className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors"
                      style={{ color: i === active ? "var(--ink, #111)" : "rgba(0,0,0,0.4)" }}
                    >
                      <span
                        className="block transition-[width,background-color] duration-300 ease-out"
                        style={{
                          width: i === active ? "20px" : "8px",
                          height: "2px",
                          backgroundColor: i === active ? "var(--accent, currentColor)" : "rgba(0,0,0,0.3)",
                        }}
                      />
                      <span className="hidden sm:inline">{s.index}</span>
                    </button>
                  ))}
                </div>

                {/* Prev / Next */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(active - 1)}
                    aria-label="Previous slide"
                    className="w-10 h-10 flex items-center justify-center border border-ink/20 hover:border-ink/60 hover:bg-ink hover:text-paper transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(active + 1)}
                    aria-label="Next slide"
                    className="w-10 h-10 flex items-center justify-center border border-ink/20 hover:border-ink/60 hover:bg-ink hover:text-paper transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}