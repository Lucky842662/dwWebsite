"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  linkedinUrl: string;
  badge?: string;
  avatarSrc: string;
  avatarAlt: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They didn't just run our ads. They rebuilt our entire funnel and shipped it in 30 days. ROAS doubled in month two. We were on Shark Tank seven months later.",
    name: "Aarav Mehta",
    role: "Founder",
    company: "Ekatra",
    badge: "★ Shark Tank India featured",
    linkedinUrl: "#",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    avatarAlt: "[REAL-PHOTO-NEEDED: Aarav Mehta headshot]",
  },
  {
    quote:
      "Most agencies disappear after the kickoff call. Whopper sends Loom updates every Friday. We always know what's next.",
    name: "Priya Sharma",
    role: "Co-founder",
    company: "Northern Store",
    linkedinUrl: "#",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    avatarAlt: "[REAL-PHOTO-NEEDED: Priya Sharma headshot]",
  },
  {
    quote:
      "Our conversion rate tripled after the Shopify rebuild. ROI on this engagement was clear by month two.",
    name: "Rohan Kapoor",
    role: "CEO",
    company: "Kava & Co",
    linkedinUrl: "#",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    avatarAlt: "[REAL-PHOTO-NEEDED: Rohan Kapoor headshot]",
  },
];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="12"
      height="12"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.732a1.764 1.764 0 110-3.528 1.764 1.764 0 010 3.528zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
    </svg>
  );
}

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function TestimonialCard({
  data,
  index,
  className,
}: {
  data: Testimonial;
  index: number;
  className?: string;
}) {
  return (
    <article
      data-testi-card
      data-idx={index}
      className={cn(
        "testi-card opacity-0 bg-paper border-t border-ink pt-8 pb-0",
        "snap-center shrink-0 w-[85vw] md:w-auto md:shrink",
        className,
      )}
    >
      <blockquote
        className="font-display italic font-normal text-ink text-[22px] leading-[1.4]"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {data.quote}
      </blockquote>

      <div className="mt-8 flex items-start gap-4">
        <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 bg-bone">
          <Image
            src={data.avatarSrc}
            alt={data.avatarAlt}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0">
          {data.badge && (
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
              {data.badge}
            </p>
          )}
          <p className="font-body text-[15px] font-semibold leading-tight text-ink">
            {data.name}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/60">
            {data.role} · {data.company}
          </p>
          <Link
            href={data.linkedinUrl}
            aria-label={`${data.name} on LinkedIn`}
            className="-ml-2 mt-1 grid place-items-center w-11 h-11 text-ink/40 hover:text-ink transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <LinkedInIcon />
          </Link>
        </div>
      </div>

      <p
        className="mt-2 text-accent text-[12px] tracking-[0.1em]"
        aria-label="5 out of 5 stars"
      >
        <span aria-hidden>★★★★★</span>
      </p>
    </article>
  );
}

export function Testimonials() {
  const rootRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".testi-card", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".testi-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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

  // Track which card is centered on mobile to drive the dot indicators
  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = scrollRef.current;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>("[data-testi-card]");
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = activeIdx;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = Number(
              entry.target.getAttribute("data-idx") ?? "0",
            );
          }
        });
        if (bestRatio > 0.5) setActiveIdx(bestIdx);
      },
      { root: container, threshold: [0.25, 0.5, 0.75, 1] },
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function scrollToCard(idx: number) {
    const target = scrollRef.current?.querySelector<HTMLElement>(
      `[data-idx="${idx}"]`,
    );
    target?.scrollIntoView({
      behavior: reduced() ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }

  return (
    <section
      ref={rootRef}
      aria-labelledby="testimonials-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
          05 — In their words
        </p>

        <h2
          id="testimonials-heading"
          className="mt-6 font-display font-normal text-ink text-balance"
          style={{
            fontSize: "clamp(2rem, 4vw, 3.75rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
          }}
        >
          Founders we&rsquo;ve worked with.
        </h2>

        <div
          ref={scrollRef}
          className={cn(
            // Mobile: horizontal snap carousel
            "mt-16 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 scroll-px-6",
            // Tablet: 2-col grid (card 1 spans full, cards 2 & 3 below)
            "md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:mx-0 md:pb-0 md:scroll-px-0",
            // Desktop: 3 equal columns
            "lg:grid-cols-3",
          )}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard
              key={t.name}
              data={t}
              index={i}
              className={i === 0 ? "md:col-span-2 lg:col-span-1" : ""}
            />
          ))}
        </div>

        {/* Mobile dot indicators */}
        <div
          className="md:hidden mt-6 flex justify-center gap-2"
          role="tablist"
          aria-label="Testimonial pagination"
        >
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={activeIdx === i}
              aria-label={`Show testimonial ${i + 1} of ${TESTIMONIALS.length}`}
              onClick={() => scrollToCard(i)}
              className={cn(
                "grid place-items-center w-11 h-11 -m-3.5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper rounded-full",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "block w-1.5 h-1.5 rounded-full transition-colors duration-200 ease-out",
                  activeIdx === i ? "bg-accent" : "bg-ink/30",
                )}
              />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
