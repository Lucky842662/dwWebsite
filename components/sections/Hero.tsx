// "use client";

// import { useRef } from "react";
// import Link from "next/link";
// import { gsap, useGSAP } from "@/lib/gsap";
// import { Container } from "@/components/ui/Container";
// import { cn } from "@/lib/utils";

// const STATS = [
//   { value: "4.2×", label: "Avg. revenue lift" },
//   { value: "₹12cr+", label: "Ad spend managed" },
//   { value: "7 mo.", label: "Launch to Shark Tank" },
// ] as const;

// function SharkFinIcon({ className }: { className?: string }) {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 14 14"
//       fill="currentColor"
//       aria-hidden
//       className={className}
//     >
//       <path d="M1 12 L 8 2 Q 12 7 12 12 Z" />
//     </svg>
//   );
// }

// function reduced() {
//   if (typeof window === "undefined") return false;
//   return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// }

// function smoothScrollToBand() {
//   if (typeof window === "undefined") return;
//   const target = document.getElementById("shark-tank-band");
//   if (!target) return;
//   target.scrollIntoView({
//     behavior: reduced() ? "auto" : "smooth",
//     block: "start",
//   });
// }

// export function Hero() {
//   const rootRef = useRef<HTMLElement | null>(null);
//   const cardRef = useRef<HTMLDivElement | null>(null);

//   useGSAP(
//     () => {
//       if (reduced()) {
//         gsap.set(
//           [
//             ".hero-badge",
//             ".hero-h1 .inner",
//             ".hero-sub",
//             ".hero-cta",
//             ".hero-proof",
//             ".hero-card",
//             ".hero-stat",
//           ],
//           { opacity: 1, y: 0, x: 0, yPercent: 0, rotation: 0 },
//         );
//         // Card resting tilt is -4deg even for reduced motion (it's a static design choice, not motion).
//         if (cardRef.current) gsap.set(cardRef.current, { rotation: -4 });
//         return;
//       }

//       const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
//       tl.from(".hero-badge", { opacity: 0, y: 20, duration: 0.5 }, 0.1)
//         .from(
//           ".hero-h1 .inner",
//           { yPercent: 100, stagger: 0.08, duration: 0.9 },
//           0.2,
//         )
//         .from(".hero-sub", { opacity: 0, y: 16, duration: 0.6 }, 0.7)
//         .from(
//           ".hero-cta",
//           { opacity: 0, y: 12, stagger: 0.08, duration: 0.5 },
//           0.9,
//         )
//         .from(".hero-proof", { opacity: 0, duration: 0.4 }, 1.1)
//         .from(
//           ".hero-card",
//           { x: 200, rotation: -8, opacity: 0, duration: 1 },
//           0.4,
//         )
//         .from(
//           ".hero-stat",
//           { opacity: 0, y: 16, stagger: 0.06, duration: 0.5 },
//           1.1,
//         );
//     },
//     { scope: rootRef },
//   );

//   const onCardEnter = () => {
//     if (reduced() || !cardRef.current) return;
//     gsap.to(cardRef.current, {
//       rotation: 0,
//       duration: 0.4,
//       ease: "power2.out",
//     });
//   };
//   const onCardLeave = () => {
//     if (reduced() || !cardRef.current) return;
//     gsap.to(cardRef.current, {
//       rotation: -4,
//       duration: 0.4,
//       ease: "power2.out",
//     });
//   };

//   return (
//     <section
//       ref={rootRef}
//       aria-labelledby="hero-heading"
//       className="relative bg-paper overflow-hidden"
//       style={{ minHeight: "max(720px, calc(100vh - 80px))" }}
//     >
//       <Container className="relative h-full flex flex-col">
//         <div className="grid grid-cols-12 gap-6 pt-10 md:pt-16">
//           {/* LEFT — Cols 1-8 */}
//           <div className="col-span-12 lg:col-span-8 flex flex-col">
//             <button
//               type="button"
//               onClick={smoothScrollToBand}
//               className={cn(
//                 "hero-badge inline-flex items-center gap-2 self-start",
//                 "border border-ink rounded-full py-2 px-4",
//                 "font-mono text-[12px] uppercase tracking-[0.08em] text-ink",
//                 "transition-colors duration-[250ms] ease-out hover:bg-ink hover:text-paper",
//                 "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
//               )}
//             >
//               <SharkFinIcon />
//               <span>Growth partner to a Shark Tank India featured brand</span>
//             </button>

//             <h1
//               id="hero-heading"
//               className={cn(
//                 "hero-h1 mt-8 font-display font-normal text-ink",
//                 "text-[clamp(2.5rem,9vw,3.5rem)] lg:text-[clamp(3rem,7vw,6.5rem)]",
//               )}
//               style={{
//                 lineHeight: 0.92,
//                 letterSpacing: "-0.035em",
//                 maxWidth: "14ch",
//               }}
//             >
//               <span className="line block overflow-hidden">
//                 <span className="inner inline-block">We build D2C brands that</span>
//               </span>
//               <span className="line block overflow-hidden">
//                 <span className="inner inline-block">
//                   scale from <em className="italic">seed</em> to
//                 </span>
//               </span>
//               <span className="line block overflow-hidden">
//                 <span className="inner inline-block">
//                   <em className="italic">shark tank.</em>
//                 </span>
//               </span>
//             </h1>

//             <p
//               className="hero-sub mt-7 font-body text-[18px] leading-[1.55] text-ink/70"
//               style={{ maxWidth: "52ch" }}
//             >
//               Performance marketing, Shopify development, and growth strategy
//               for ambitious founders. Based in Jaipur. Working globally.
//             </p>

//             <div className="mt-10 flex flex-wrap items-center gap-4">
//               <Link
//                 href="/contact"
//                 className={cn(
//                   "hero-cta inline-flex items-center justify-center",
//                   "h-12 px-7 font-medium font-body min-h-[44px]",
//                   "bg-ink text-paper transition-colors duration-200 ease-out hover:bg-accent",
//                   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
//                 )}
//               >
//                 Get my free Shopify audit
//                 <span aria-hidden className="ml-1">
//                   →
//                 </span>
//               </Link>
//               <Link
//                 href="/work"
//                 className={cn(
//                   "hero-cta inline-flex items-center justify-center",
//                   "h-12 px-7 font-medium font-body min-h-[44px]",
//                   "border border-ink text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-paper",
//                   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
//                 )}
//               >
//                 See our work
//               </Link>
//             </div>

//             <p className="hero-proof mt-4 font-mono text-[12px] text-ink/60">
//               <span className="text-accent" aria-hidden>
//                 ★★★★★
//               </span>
//               <span className="sr-only">5 out of 5 stars,</span>{" "}
//               4.9 on Clutch · Trusted by 50+ D2C brands
//             </p>
//           </div>

//           {/* RIGHT — Ekatra Card (cols 9-12, peeks 80px off right edge) */}
//           <div className="hidden lg:flex col-span-4 justify-end items-start">
//             <div className="relative translate-x-20">
//               <div
//                 ref={cardRef}
//                 onMouseEnter={onCardEnter}
//                 onMouseLeave={onCardLeave}
//                 onFocus={onCardEnter}
//                 onBlur={onCardLeave}
//                 className="hero-card relative bg-ink text-paper p-8 flex flex-col justify-between will-change-transform"
//                 style={{
//                   width: "420px",
//                   aspectRatio: "3 / 4",
//                   transform: "rotate(-4deg)",
//                 }}
//               >
//                 <div>
//                   <p className="font-display text-[28px] font-semibold tracking-tight leading-none">
//                     EKATRA
//                   </p>
//                   <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
//                     Shark Tank India · Season 3
//                   </p>
//                 </div>
//                 <div>
//                   <p className="font-display text-[88px] leading-none font-normal tracking-[-0.04em]">
//                     4.2×
//                   </p>
//                   <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
//                     Revenue lift
//                   </p>
//                 </div>
//                 <Link
//                   href="/work/ekatra-shark-tank-india"
//                   className="font-mono text-[11px] uppercase tracking-[0.08em] self-start underline underline-offset-4 transition-colors duration-200 ease-out hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
//                 >
//                   View case study →
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* STATS STRIP */}
//         <div className="mt-auto pt-8 pb-12 border-t border-bone">
//           <div className="grid grid-cols-3">
//             {STATS.map((s, i) => (
//               <div
//                 key={s.label}
//                 className={cn(
//                   "hero-stat px-3 md:px-8",
//                   i === 0 && "pl-0",
//                   i === STATS.length - 1 && "pr-0",
//                   i < STATS.length - 1 && "border-r border-bone",
//                 )}
//               >
//                 <p className="font-display font-normal text-ink text-[28px] md:text-[48px] leading-none tracking-[-0.02em]">
//                   {s.value}
//                 </p>
//                 <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/60">
//                   {s.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }


"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const STATS = [
  { value: "4.2×", label: "Avg. revenue lift" },
  { value: "₹12cr+", label: "Ad spend managed" },
  { value: "7 mo.", label: "Launch to Shark Tank" },
] as const;

const CASE_STUDIES = [
  { id: "ekatra", title: "EKATRA", subtitle: "Shark Tank India · Season 3", stat: "4.2×", statLabel: "Revenue lift", href: "/work/ekatra" },
  { id: "snitch", title: "SNITCH", subtitle: "Fast Fashion D2C", stat: "10cr+", statLabel: "Monthly Revenue", href: "/work/snitch" },
  { id: "heads-up", title: "HUFT", subtitle: "Pet Care Leader", stat: "2.5×", statLabel: "ROAS Increase", href: "/work/huft" },
  { id: "rare-rabbit", title: "RARE", subtitle: "Premium Lifestyle", stat: "65%", statLabel: "Retention Rate", href: "/work/rare" },
  { id: "boat", title: "BOAT", subtitle: "Audio Wearables", stat: "₹500cr", statLabel: "Scale Managed", href: "/work/boat" },
];

function SharkFinIcon({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden className={className}>
      <path d="M1 12 L 8 2 Q 12 7 12 12 Z" />
    </svg>
  );
}

function reduced() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function smoothScrollToBand() {
  if (typeof window === "undefined") return;
  const target = document.getElementById("shark-tank-band");
  if (!target) return;
  target.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
}

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Initial Entrance Animation
  useGSAP(() => {
    if (reduced()) {
      gsap.set(".hero-h1 .inner, .hero-sub, .hero-cta, .hero-stat", { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-badge", { opacity: 0, y: 20, duration: 0.5 }, 0.1)
      .from(".hero-h1 .inner", { yPercent: 100, stagger: 0.08, duration: 0.9 }, 0.2)
      .from(".hero-sub", { opacity: 0, y: 16, duration: 0.6 }, 0.7)
      .from(".hero-cta", { opacity: 0, y: 12, stagger: 0.08, duration: 0.5 }, 0.9)
      .from(".hero-card-wrapper", { x: 200, opacity: 0, rotation: 10, stagger: 0.1, duration: 1 }, 0.4)
      .from(".hero-stat", { opacity: 0, y: 16, stagger: 0.06, duration: 0.5 }, 1.1);
  }, { scope: rootRef });

  // Shuffle Logic
  const shuffleDeck = () => {
    if (reduced()) {
      setActiveIdx((prev) => (prev + 1) % CASE_STUDIES.length);
      return;
    }

    const cards = gsap.utils.toArray<HTMLElement>(".hero-card-wrapper");
    const topCard = cards[activeIdx];

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIdx((prev) => (prev + 1) % CASE_STUDIES.length);
      }
    });

    // Throw top card out, then move to back
    tl.to(topCard, {
      x: 300,
      rotation: 15,
      opacity: 0,
      duration: 0.4,
      ease: "back.in(1.7)"
    })
    .set(topCard, { zIndex: 0 })
    .to(topCard, {
      x: 0,
      rotation: -4,
      opacity: 1,
      duration: 0.4,
      delay: 0.1,
      ease: "power2.out"
    });
  };

  return (
    <section ref={rootRef} className="relative bg-paper overflow-hidden" style={{ minHeight: "max(720px, calc(100vh - 80px))" }}>
      <Container className="relative h-full flex flex-col">
        <div className="grid grid-cols-12 gap-6 pt-10 md:pt-16">
          <div className="col-span-12 lg:col-span-8 flex flex-col">
            <button type="button" onClick={smoothScrollToBand} className="hero-badge inline-flex items-center gap-2 self-start min-h-[44px] border border-ink rounded-full py-2 px-4 font-mono text-[12px] uppercase tracking-[0.08em] hover:bg-ink hover:text-paper transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">
              <SharkFinIcon />
              <span>Growth partner to Shark Tank featured brands</span>
            </button>

            <h1 className="hero-h1 mt-8 font-display text-[clamp(2.5rem,9vw,3.5rem)] lg:text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.035em]">
              <span className="line block overflow-hidden"><span className="inner inline-block">We build D2C brands that</span></span>
              <span className="line block overflow-hidden"><span className="inner inline-block">scale from <em className="italic">seed</em> to</span></span>
              <span className="line block overflow-hidden"><span className="inner inline-block"><em className="italic">shark tank.</em></span></span>
            </h1>

            <p className="hero-sub mt-7 font-body text-[18px] text-ink/70 max-w-[52ch]">
              Performance marketing, Shopify development, and growth strategy for ambitious founders.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="hero-cta inline-flex items-center justify-center h-12 px-7 min-h-[44px] font-body font-medium bg-ink text-paper transition-colors duration-200 ease-out hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">Get free audit →</Link>
              <Link href="/work" className="hero-cta inline-flex items-center justify-center h-12 px-7 min-h-[44px] font-body font-medium border border-ink text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper">See our work</Link>
            </div>
          </div>

          {/* THE SHUFFLE DECK */}
          <div className="hidden lg:flex col-span-4 justify-end items-start relative pt-10">
            <div ref={deckRef} className="relative w-full max-w-[420px] h-[560px] translate-x-12 cursor-pointer will-change-transform" onClick={shuffleDeck}>
              {CASE_STUDIES.map((study, i) => {
                // Logic to calculate visual order
                const isTop = i === activeIdx;
                const position = (i - activeIdx + CASE_STUDIES.length) % CASE_STUDIES.length;
                
                return (
                  <div
                    key={study.id}
                    className="hero-card-wrapper absolute inset-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform"
                    style={{
                      zIndex: CASE_STUDIES.length - position,
                      transform: `rotate(${-4 + (position * 2)}deg) translate(${position * 8}px, ${position * 8}px)`,
                      pointerEvents: isTop ? "auto" : "none"
                    }}
                  >
                    <div className="hero-card bg-ink text-paper p-8 flex flex-col justify-between h-full w-full shadow-2xl">
                      <div>
                        <p className="font-display text-[28px] font-semibold">{study.title}</p>
                        <p className="mt-3 font-mono text-[11px] uppercase opacity-60">{study.subtitle}</p>
                      </div>
                      <div>
                        <p className="font-display text-[88px] leading-none tracking-tighter">{study.stat}</p>
                        <p className="mt-3 font-mono text-[11px] uppercase opacity-60">{study.statLabel}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] opacity-40">CLICK TO SHUFFLE</span>
                        <Link href={study.href} className="font-mono text-[11px] uppercase underline underline-offset-4 hover:text-accent">
                          View case study →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-8 pb-12 border-t border-bone">
          <div className="grid grid-cols-3">
            {STATS.map((s, i) => (
              <div key={s.label} className={cn("hero-stat px-3 md:px-8", i < STATS.length - 1 && "border-r border-bone")}>
                <p className="font-display text-[28px] md:text-[48px] leading-none">{s.value}</p>
                <p className="mt-2 font-mono text-[11px] uppercase opacity-60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}