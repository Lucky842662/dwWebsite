// import type { Metadata } from "next";
// import { Container } from "@/components/ui/Container";
// import { SectionHeading } from "@/components/ui/SectionHeading";
// import { Eyebrow } from "@/components/ui/Eyebrow";
// import { pageMeta } from "@/lib/seo";

// export const metadata: Metadata = pageMeta({
//   title: "Work — D2C brands we've grown",
//   description:
//     "Selected case studies from Digital Whopper — from kitchen experiments to Shark Tank India featured brands. Numbers, outcomes, and the playbooks behind them.",
//   path: "/work",
// });

// export default function WorkPage() {
//   return (
//     <Container className="py-20 md:py-32">
//       <Eyebrow>Work</Eyebrow>
//       <SectionHeading as="h1" className="mt-4">
//         Selected outcomes
//       </SectionHeading>
//       <p className="mt-6 text-body-lg text-ink/70 max-w-xl">
//         Case study index scaffold. Cards will be added in a later step.
//       </p>
//     </Container>
//   );
// }
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Work — D2C brands we've grown",
  description:
    "Selected case studies from Digital Whopper — from kitchen experiments to Shark Tank India featured brands. Numbers, outcomes, and the playbooks behind them.",
  path: "/work",
});

/* ─── Data ───────────────────────────────────────────────────────────────── */

type CaseStudy = {
  id: string;
  sharkTank?: boolean;
  episode?: string;
  index: string;
  brand: string;
  category: string;
  tagline: string;
  image: string;
  metrics: { value: string; label: string }[];
  services: string[];
  outcome: string;
};

const CASES: CaseStudy[] = [
  {
    id: "boondh",
    sharkTank: true,
    episode: "Shark Tank India — S2",
    index: "01",
    brand: "Boondh",
    category: "Sustainable Menstrual Care",
    tagline: "From niche DTC to national conversation.",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1400&q=80",
    metrics: [
      { value: "4.2×", label: "ROAS" },
      { value: "310%", label: "Revenue growth" },
      { value: "₹1.8Cr", label: "Monthly revenue at peak" },
    ],
    services: ["Performance Media", "Creative Strategy", "Email & Retention"],
    outcome:
      "Built the full-funnel playbook before the Shark Tank episode aired — so when the spike came, we captured it. CAC halved inside 60 days post-show.",
  },
  {
    id: "skippi",
    sharkTank: true,
    episode: "Shark Tank India — S1",
    index: "02",
    brand: "Skippi Ice Pops",
    category: "D2C Frozen Foods",
    tagline: "India's first natural ice pop brand, scaled fast.",
    image:
      "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=1400&q=80",
    metrics: [
      { value: "6×", label: "Orders post-Shark Tank" },
      { value: "58%", label: "Reduction in CAC" },
      { value: "₹90L", label: "Revenue — Month 3" },
    ],
    services: ["Paid Social", "Influencer Ops", "Shopify CRO"],
    outcome:
      "Rewired the ad account 48 hrs before the episode. The ROAS held through a 6× demand surge. Zero stockout on the digital side.",
  },
  {
    id: "heads-up",
    sharkTank: true,
    episode: "Shark Tank India — S2",
    index: "03",
    brand: "Heads Up For Tails",
    category: "Premium Pet Care",
    tagline: "Pet parents are the most loyal customers — if you earn it.",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1400&q=80",
    metrics: [
      { value: "2.9×", label: "Repeat purchase rate" },
      { value: "220%", label: "Email revenue lift" },
      { value: "41%", label: "LTV improvement" },
    ],
    services: ["Retention & CRM", "Meta Ads", "Brand Strategy"],
    outcome:
      "Shifted the brand from acquisition-obsessed to retention-led. LTV moved more in 90 days than the previous 12 months combined.",
  },
  {
    id: "jimni",
    sharkTank: true,
    episode: "Shark Tank India — S3",
    index: "04",
    brand: "Jimni",
    category: "Vernacular EdTech",
    tagline: "Education for Bharat — marketed like a global brand.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80",
    metrics: [
      { value: "11×", label: "Lead volume" },
      { value: "₹28", label: "Cost per lead" },
      { value: "68%", label: "Enrolment conversion" },
    ],
    services: ["YouTube Ads", "Hindi Creative", "Funnel Architecture"],
    outcome:
      "Built vernacular creatives from scratch. Cracked a ₹28 CPL in a category where ₹200 is considered good. Enrolments scaled 4× in one quarter.",
  },
  {
    id: "nosh",
    sharkTank: false,
    index: "05",
    brand: "Nosh Detox",
    category: "Health & Wellness D2C",
    tagline: "Premium wellness, priced for the Indian market.",
    image:
      "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1400&q=80",
    metrics: [
      { value: "3.7×", label: "ROAS (blended)" },
      { value: "190%", label: "Subscription growth" },
      { value: "22%", label: "Cart abandon recovery" },
    ],
    services: ["Google & Meta", "Subscription CRO", "Creative Production"],
    outcome:
      "Rebuilt the subscription funnel end-to-end. Abandoned cart flows alone now recover ₹12L/month. Blended ROAS stabilised above 3.5× for 6 straight months.",
  },
];

const SHARK_TANK_CASES = CASES.filter((c) => c.sharkTank);
const OTHER_CASES = CASES.filter((c) => !c.sharkTank);

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function WorkPage() {
  return (
    <main className="bg-paper">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 md:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/50">
                Selected Work
              </p>
              <h1
                className="mt-5 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(2.4rem, 5.5vw, 5rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.025em",
                  maxWidth: "18ch",
                }}
              >
                Brands we have grown. Numbers that prove it.
              </h1>
              <p
                className="mt-7 font-body text-[17px] leading-[1.6] text-ink/65"
                style={{ maxWidth: "58ch" }}
              >
                From kitchen-table startups to Shark Tank India featured brands —
                every outcome here was built on the same principle: full transparency,
                senior ownership, and creative that earns its spend.
              </p>
            </div>

            <div className="hidden md:flex md:col-span-2 md:col-start-11 justify-end items-start gap-3">
              <span
                aria-hidden
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/40 whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                5 Brands — 4 on Shark Tank
              </span>
              <span aria-hidden className="block w-px bg-accent" style={{ height: "180px" }} />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Shark Tank Spotlight ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          {/* Section label */}
          <div className="grid grid-cols-12 gap-6 mb-14">
            <div className="col-span-12 md:col-span-10 md:col-start-2 flex items-center gap-6">
              <div>
                <div className="flex items-center gap-3">
                  {/* Shark Tank badge */}
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-paper"
                    style={{ backgroundColor: "#E8321A" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                      <polygon points="5,1 6.5,4 10,4.5 7.5,7 8.1,10.5 5,8.8 1.9,10.5 2.5,7 0,4.5 3.5,4" fill="currentColor" />
                    </svg>
                    Shark Tank India
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink/40">
                    Featured Brands
                  </span>
                </div>
                <h2
                  className="mt-3 font-display italic font-normal text-ink"
                  style={{
                    fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.02em",
                  }}
                >
                  When the cameras came on, we were already ready.
                </h2>
              </div>
            </div>
          </div>

          {/* Shark Tank case cards — alternating layout */}
          <div className="space-y-0 divide-y divide-ink/10">
            {SHARK_TANK_CASES.map((cs, i) => (
              <div
                key={cs.id}
                className="grid grid-cols-12 gap-0 group"
              >
                {/* Image — alternates left/right */}
                <div
                  className={`col-span-12 md:col-span-6 overflow-hidden relative ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                  style={{ aspectRatio: "4/3" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cs.image}
                    alt={`${cs.brand} campaign`}
                    width={1400}
                    height={1050}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform"
                  />
                  {/* Shark Tank ribbon */}
                  <div
                    className="absolute top-6 left-0 flex items-center gap-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.07em] text-paper"
                    style={{ backgroundColor: "#E8321A" }}
                  >
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden>
                      <polygon points="5,1 6.5,4 10,4.5 7.5,7 8.1,10.5 5,8.8 1.9,10.5 2.5,7 0,4.5 3.5,4" fill="currentColor" />
                    </svg>
                    {cs.episode}
                  </div>
                  {/* Index */}
                  <div
                    className="absolute bottom-0 right-0 bg-paper px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink/60"
                    style={{ borderTop: "1px solid rgba(0,0,0,0.1)", borderLeft: "1px solid rgba(0,0,0,0.1)" }}
                  >
                    {cs.index}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`col-span-12 md:col-span-6 flex flex-col justify-between p-8 md:p-12 border-ink/10 ${
                    i % 2 === 1 ? "md:order-1 md:border-r" : "md:border-l"
                  } border-t md:border-t-0`}
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-accent">
                      {cs.category}
                    </p>
                    <h3
                      className="mt-3 font-display italic font-normal text-ink"
                      style={{
                        fontSize: "clamp(1.6rem, 2.2vw, 2rem)",
                        lineHeight: 1.08,
                        letterSpacing: "-0.018em",
                      }}
                    >
                      {cs.brand}
                    </h3>
                    <p className="mt-2 font-body text-[16px] leading-[1.5] text-ink/55">
                      {cs.tagline}
                    </p>

                    {/* Metrics */}
                    <div className="mt-8 grid grid-cols-3 gap-4 pb-8 border-b border-ink/10">
                      {cs.metrics.map((m) => (
                        <div key={m.label}>
                          <p
                            className="font-display italic text-ink"
                            style={{ fontSize: "clamp(1.4rem, 2vw, 1.8rem)", letterSpacing: "-0.02em", lineHeight: 1 }}
                          >
                            {m.value}
                          </p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/45">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Outcome */}
                    <p className="mt-7 font-body text-[15px] leading-[1.65] text-ink/65">
                      {cs.outcome}
                    </p>
                  </div>

                  {/* Services tags */}
                  <div className="mt-8 flex flex-wrap gap-2">
                    {cs.services.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/60 border border-ink/15"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Other Case Studies ───────────────────────────────────────── */}
      {OTHER_CASES.length > 0 && (
        <section className="py-20 md:py-28 border-b border-ink/10">
          <Container>
            <div className="grid grid-cols-12 gap-6 mb-12">
              <div className="col-span-12 md:col-span-10 md:col-start-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40">
                  More Work
                </p>
                <h2
                  className="mt-3 font-display italic font-normal text-ink"
                  style={{
                    fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Beyond the spotlight.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {OTHER_CASES.map((cs) => (
                <div key={cs.id} className="col-span-12 md:col-span-5 md:col-start-2 group">
                  {/* Image */}
                  <div className="w-full overflow-hidden relative" style={{ aspectRatio: "16/10" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cs.image}
                      alt={`${cs.brand} campaign`}
                      width={1400}
                      height={875}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform"
                    />
                    <div
                      className="absolute bottom-0 left-0 bg-paper px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink/60"
                      style={{ borderTop: "1px solid rgba(0,0,0,0.1)", borderRight: "1px solid rgba(0,0,0,0.1)" }}
                    >
                      {cs.index}
                    </div>
                  </div>

                  <div className="mt-5 pb-8 border-b border-ink/10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-accent">
                      {cs.category}
                    </p>
                    <h3
                      className="mt-2 font-display italic font-normal text-ink group-hover:text-accent transition-colors"
                      style={{ fontSize: "clamp(1.3rem, 1.8vw, 1.6rem)", lineHeight: 1.1, letterSpacing: "-0.015em" }}
                    >
                      {cs.brand}
                    </h3>
                    <p className="mt-3 font-body text-[15px] leading-[1.6] text-ink/60">
                      {cs.outcome}
                    </p>

                    <div className="mt-5 flex gap-6">
                      {cs.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <p
                            className="font-display italic text-ink"
                            style={{ fontSize: "1.4rem", letterSpacing: "-0.02em", lineHeight: 1 }}
                          >
                            {m.value}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/45">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {cs.services.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/55 border border-ink/12"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 md:col-start-3 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/40">
                Your brand, next
              </p>
              <h2
                className="mt-4 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.75rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.025em",
                }}
              >
                Ready to build a case study of your own?
              </h2>
              <p className="mt-6 font-body text-[17px] leading-[1.6] text-ink/60 max-w-[52ch] mx-auto">
                Whether you are pre-Shark Tank or post — the playbook starts with a
                conversation. No pitch decks. No retainer pressure. Just what it takes.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/916200379161"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-ink text-paper font-mono text-[12px] uppercase tracking-[0.06em] hover:bg-accent transition-colors group"
                >
                  Let&apos;s talk on WhatsApp
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="group-hover:translate-x-1 transition-transform">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                  </svg>
                </a>
                <a
                  href="/about"
                  className="inline-flex items-center gap-3 px-8 py-4 border border-ink/20 font-mono text-[12px] uppercase tracking-[0.06em] text-ink hover:border-ink/60 transition-colors"
                >
                  About the team
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}