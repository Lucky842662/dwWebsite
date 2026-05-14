"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function BookCallCTA() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
        },
      });

      tl.from(".cta-title-line", {
        y: 60,
        opacity: 0,
        rotateX: -20,
        stagger: 0.15,
        duration: 1,
        ease: "power4.out",
      })
      .from(".cta-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.6");
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative bg-[#0A0A0A] py-24 md:py-40 overflow-hidden text-white"
    >
      {/* Abstract Background Element for 'Premium' feel */}
      <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(1000px,100vw)] h-[clamp(200px,30vw,400px)] bg-accent/5 blur-[120px] rounded-full pointer-events-none will-change-transform" />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 xl:gap-24">
          
          {/* Left: Persuasion Copy */}
          <div className="flex-1">
            <header>
              <p className="cta-reveal font-mono text-[11px] uppercase tracking-[0.2em] text-accent font-bold">
                Direct Access
              </p>
              <h2 className="mt-8 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-tight">
                <span className="cta-title-line block">Book a 20-min</span>
                <span className="cta-title-line block italic text-white/40">Strategy Call.</span>
              </h2>
            </header>

            <div className="cta-reveal mt-10 space-y-6 max-w-[48ch]">
              <p className="font-body text-lg md:text-xl text-white/60 leading-relaxed">
                {`Skip the sales deck. You'll speak directly with our founder to audit your Shopify store, identify revenue leaks, and build a growth roadmap.`}
              </p>
              
              <ul className="space-y-4 font-mono text-[12px] uppercase tracking-wider text-white/40">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Real-time Shopify Audit
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Growth Strategy Roadmap
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Zero-pressure consultation
                </li>
              </ul>
            </div>

            <div className="cta-reveal mt-12 flex flex-col sm:flex-row items-center gap-6">
              <Button href="/contact" variant="primary" className="px-10 h-14 text-base">
                Secure your slot →
              </Button>
              <div className="text-left">
                <div className="flex gap-0.5 text-accent text-sm">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="font-mono text-[10px] uppercase text-white/40 tracking-tighter mt-1">
                  Top Rated on Clutch · 4.9/5
                </p>
              </div>
            </div>
          </div>

          {/* Right: The 'Premium' Calendly Wrapper */}
          <div className="cta-reveal w-full lg:w-full lg:max-w-[580px]">
            <div className="relative group">
              {/* Glassmorphism Frame */}
              <div className="absolute -inset-0.5 bg-gradient-to-b from-white/10 to-transparent rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
              
              <div className="relative bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
                <div className="h-12 border-b border-white/10 flex items-center px-6 justify-between bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/30">
                    Secure Booking Interface
                  </span>
                </div>
                
                {/* Embed Area */}
                <div className="h-[580px] bg-white/[0.01]">
                   {/* 
                      When ready, replace this div with the Calendly Inline Widget.
                      Tip: Use a 'dark' theme in Calendly settings to match this UI.
                   */}
                   <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center">
                     <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center mb-4 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-accent" />
                     </div>
                     <p className="font-display text-lg text-white/60">Select a date & time</p>
                     <p className="font-mono text-[11px] text-white/30 mt-2 uppercase tracking-widest">
                       Connecting to scheduler...
                     </p>
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}