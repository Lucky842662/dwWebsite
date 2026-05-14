// import type { Metadata } from "next";
// import { Container } from "@/components/ui/Container";
// import { SectionHeading } from "@/components/ui/SectionHeading";
// import { Eyebrow } from "@/components/ui/Eyebrow";
// import { pageMeta } from "@/lib/seo";

// export const metadata: Metadata = pageMeta({
//   title: "About — The team behind Digital Whopper",
//   description:
//     "Why we built a small-by-design D2C growth agency in Jaipur — and why our clients stay through every campaign cycle.",
//   path: "/about",
// });

// export default function AboutPage() {
//   return (
//     <Container className="py-20 md:py-32">
//       <Eyebrow>About</Eyebrow>
//       <SectionHeading as="h1" className="mt-4">
//         About Digital Whopper
//       </SectionHeading>
//       <p className="mt-6 text-body-lg text-ink/70 max-w-xl">
//         About page scaffold.
//       </p>
//     </Container>
//   );
// }

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About — The team behind Digital Whopper",
  description:
    "Why we built a small-by-design D2C growth agency in Jaipur — and why our clients stay through every campaign cycle.",
  path: "/about",
});

const STATS = [
  { value: "2019", label: "Founded" },
  { value: "80+", label: "Brands Scaled" },
  { value: "₹40Cr+", label: "Ad Spend Managed" },
  { value: "Jaipur", label: "Headquartered" },
];

const VALUES = [
  {
    index: "01",
    title: "Radical Transparency",
    body: "No 40-slide decks. One page. What moved, what didn't, what we're changing — every week, no exceptions.",
  },
  {
    index: "02",
    title: "Outcome Over Output",
    body: "We don't bill by the post or the hour. We're measured by the number that matters: your growth.",
  },
  {
    index: "03",
    title: "Small by Design",
    body: "We cap our client roster deliberately. Every brand we take on gets a senior strategist — not a junior exec.",
  },
  {
    index: "04",
    title: "Full-Stack Growth",
    body: "Creative, media, CRO, email, dev — one team, one Slack, one owner. No pointing fingers across vendors.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-paper">
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 md:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/50">
                About Digital Whopper
              </p>

              <h1
                className="mt-5 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(2.4rem, 5.5vw, 5rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.025em",
                  maxWidth: "16ch",
                }}
              >
                We are not an agency. We are your growth partner.
              </h1>
            </div>

            {/* Rotated label — desktop */}
            <div className="hidden md:flex md:col-span-2 md:col-start-11 justify-end items-start gap-3">
              <span
                aria-hidden
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/40 whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Est. 2019 — Jaipur, IN
              </span>
              <span
                aria-hidden
                className="block w-px bg-accent"
                style={{ height: "180px" }}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Stats bar ───────────────────────────────────────────────── */}
      <section className="border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-ink/10">
            {STATS.map((s) => (
              <div key={s.label} className="px-6 py-10 md:py-12">
                <p
                  className="font-display italic text-ink"
                  style={{
                    fontSize: "clamp(2rem, 3.5vw, 3rem)",
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.value}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.07em] text-ink/50">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Who We Are ──────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            {/* Kicker col */}
            <div className="col-span-12 md:col-span-2 md:col-start-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 md:sticky md:top-32">
                Who we are
              </p>
            </div>

            {/* Copy col */}
            <div className="col-span-12 md:col-span-6 md:col-start-5">
              <p
                className="font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)",
                  lineHeight: 1.2,
                  letterSpacing: "-0.015em",
                }}
              >
                At Digital Whopper, we are not just another digital marketing agency.
                We are your creative growth partner.
              </p>

              <div
                className="mt-8 space-y-5 font-body text-[17px] leading-[1.65] text-ink/70"
                style={{ maxWidth: "60ch" }}
              >
                <p>
                  Our objective is simple: help you grow your business online with
                  smart, data-backed digital strategies that are built for the long haul —
                  not just the next campaign spike. Whether you are a D2C startup dreaming
                  big or a scaling brand looking to push further, we have got your back.
                </p>
                <p>
                  Founded in 2019 in Jaipur, Rajasthan, we started with one conviction:
                  most brands deserve better than generic playbooks and monthly reports
                  nobody reads. So we built the opposite — a boutique, senior-led team that
                  operates with full transparency, weekly accountability, and genuine skin
                  in the outcome.
                </p>
                <p>
                  Five years and 80+ brands later, that conviction hasn&apos;t changed. What has
                  changed is the scale at which we can execute it.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Founder ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6 items-start">
            {/* Photo placeholder */}
            <div className="col-span-12 md:col-span-4 md:col-start-2">
              <div
                className="relative w-full bg-ink/5 overflow-hidden"
                style={{ aspectRatio: "3 / 4" }}
              >
                {/* Replace src with actual founder photo */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                  alt="Harsh Agarwal, Founder of Digital Whopper"
                  width={800}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                {/* Accent stripe */}
                <span
                  aria-hidden
                  className="absolute top-0 right-0 w-1 bg-accent"
                  style={{ height: "64px" }}
                />
              </div>
            </div>

            {/* Founder copy */}
            <div className="col-span-12 md:col-span-5 md:col-start-7 flex flex-col justify-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40">
                Founder &amp; CEO
              </p>

              <h2
                className="mt-4 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                }}
              >
                Harsh Agarwal
              </h2>

              <div
                className="mt-1 font-mono text-[12px] uppercase tracking-[0.06em] text-accent"
              >
                Est. Digital Whopper, 2019
              </div>

              <div
                className="mt-7 space-y-5 font-body text-[17px] leading-[1.65] text-ink/70"
                style={{ maxWidth: "52ch" }}
              >
                <p>
                  Harsh started Digital Whopper after watching too many promising D2C
                  brands bleed budget on agencies that optimised for retainer comfort, not
                  client growth. A performance marketer by training and a builder by
                  instinct, he set out to create something structurally different.
                </p>
                <p>
                  His approach — radical transparency, senior ownership, outcomes over
                  outputs — became the DNA of Digital Whopper and remains the reason
                  clients rarely leave after the first campaign cycle.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <span
                  aria-hidden
                  className="block h-px w-10 bg-accent"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink/50">
                  Jaipur, Rajasthan — India
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Values ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-2 md:col-start-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 md:sticky md:top-32">
                How we work
              </p>
            </div>

            <div className="col-span-12 md:col-span-8 md:col-start-5">
              <div className="divide-y divide-ink/10">
                {VALUES.map((v) => (
                  <div key={v.index} className="grid grid-cols-12 gap-4 py-8 group">
                    <div className="col-span-1">
                      <span className="font-mono text-[11px] text-ink/30">
                        {v.index}
                      </span>
                    </div>
                    <div className="col-span-11 md:col-span-5">
                      <h3
                        className="font-display italic font-normal text-ink group-hover:text-accent transition-colors"
                        style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)", lineHeight: 1.1, letterSpacing: "-0.01em" }}
                      >
                        {v.title}
                      </h3>
                    </div>
                    <div className="col-span-12 md:col-span-6 md:col-start-7 pl-5 md:pl-0">
                      <p className="font-body text-[16px] leading-[1.6] text-ink/65">
                        {v.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Map + CTA ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6 items-start">
            {/* Map */}
            <div className="col-span-12 md:col-span-7 md:col-start-2">
              <div className="w-full overflow-hidden border border-ink/10" style={{ aspectRatio: "16/9" }}>
                <iframe
                  title="Digital Whopper office location"
                  src="https://www.google.com/maps?ll=26.85026,75.816428&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=2807242734802561377&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink/40">
                Jaipur, Rajasthan, India — 302 001
              </p>
            </div>

            {/* CTA card */}
            <div className="col-span-12 md:col-span-3 md:col-start-10 flex flex-col justify-between self-stretch">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40">
                  Ready to grow?
                </p>
                <h2
                  className="mt-4 font-display italic font-normal text-ink"
                  style={{
                    fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Let&apos;s talk about your brand.
                </h2>
                <p className="mt-5 font-body text-[16px] leading-[1.6] text-ink/65">
                  No pitch deck, no retainer pressure. Just a straight conversation
                  about where you are and where you want to be.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-3">
                <a
                  href="https://wa.me/916200379161"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-6 py-4 bg-ink text-paper font-mono text-[12px] uppercase tracking-[0.06em] hover:bg-accent transition-colors group"
                >
                  <span>Let&apos;s talk on WhatsApp</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden
                    className="group-hover:translate-x-1 transition-transform"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                  </svg>
                </a>

                <div
                  className="px-6 py-4 border border-ink/15"
                  style={{ fontSize: "13px" }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink/40 mb-1">
                    Or reach us at
                  </p>
                  <a
                    href="mailto:hello@digitalwhopper.com"
                    className="font-body text-[15px] text-ink hover:text-accent transition-colors"
                  >
                    hello@digitalwhopper.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}