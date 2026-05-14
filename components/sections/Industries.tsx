"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";

const INDUSTRIES = [
  "D2C E-commerce",
  "Shopify Brands",
  "Beauty & Personal Care",
  "Food & Beverage",
  "Fashion & Apparel",
  "Home & Lifestyle",
  "Health & Wellness",
  "Fitness & Supplements",
  "SaaS",
  "Healthcare",
  "EdTech",
  "FinTech",
  "Travel & Hospitality",
  "Real Estate",
  "Startups",
] as const;

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Industries() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".industry-chip", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".industry-chip",
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.03,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 90%",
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
      aria-label="Industries we work with"
      className="bg-paper border-y border-bone py-12 md:py-20 section-contain"
    >
      <Container>
        <p className="text-center font-display italic text-[12px] uppercase tracking-[0.04em] text-ink/60">
          Industries we know inside-out
        </p>

        <ul className="mt-8 flex flex-wrap justify-center gap-3 list-none">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry}
              className="industry-chip opacity-0 inline-flex items-center min-h-[44px] border border-ink py-2 px-4 font-mono text-[12px] uppercase tracking-[0.04em] text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-paper cursor-default select-none"
            >
              {industry}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
