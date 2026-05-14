import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Article, WithContext } from "schema-dts";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/animations/FadeUp";
import { SITE_NAME, SITE_URL, pageMeta } from "@/lib/seo";

const SLUG = "ekatra-shark-tank-india";
const TITLE =
  "Case Study: Ekatra — From DTC startup to Shark Tank India | Digital Whopper";
const DESCRIPTION =
  "How we partnered with Ekatra on the growth journey that led to their Shark Tank India feature. 4.2× revenue, 62% AOV increase, 7 months.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: `/work/${SLUG}`,
  absoluteTitle: true,
});

const articleJsonLd: WithContext<Article> = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "How Ekatra went from kitchen experiment to Shark Tank India in 7 months",
  description: DESCRIPTION,
  url: `${SITE_URL}/work/${SLUG}`,
  datePublished: "2024-11-15",
  dateModified: "2026-05-10",
  author: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
    },
  },
  image: [`${SITE_URL}/og-image.png`],
  about: {
    "@type": "Organization",
    name: "Ekatra",
  },
};

const RESULTS_TABLE: { label: string; before: string; after: string }[] = [
  { label: "Conversion rate", before: "0.8%", after: "2.6%" },
  { label: "AOV", before: "₹680", after: "₹1,102" },
  { label: "Monthly revenue", before: "₹4.2L", after: "₹17.6L" },
  { label: "Meta CAC", before: "₹1,180", after: "₹740" },
];

const KEY_STATS = [
  { value: "4.2×", label: "Revenue lift" },
  { value: "62%", label: "AOV increase" },
  { value: "₹2.8cr", label: "Ad spend at 3.4 ROAS" },
  { value: "7 mo.", label: "Launch to Shark Tank" },
];

const SERVICE_CHIPS = [
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Shopify Development", href: "/services/shopify" },
  { label: "SEO", href: "/services/seo" },
  { label: "Social Media", href: "/services/social-media" },
];

function ChartCurve({ accent = false }: { accent?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 80"
      fill="none"
      stroke={accent ? "#FF4D1C" : "#0A0A0A"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="w-full h-auto"
    >
      <line x1="0" y1="78" x2="200" y2="78" stroke="#E8E6E1" />
      <line x1="0" y1="0" x2="0" y2="78" stroke="#E8E6E1" />
      <path
        d={
          accent
            ? "M2 70 L 28 64 L 56 58 L 84 46 L 112 30 L 140 22 L 168 14 L 196 6"
            : "M2 68 L 28 60 L 56 50 L 84 38 L 112 30 L 140 22 L 168 16 L 196 10"
        }
      />
      <circle cx="196" cy={accent ? 6 : 10} r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.732a1.764 1.764 0 110-3.528 1.764 1.764 0 010 3.528zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
    </svg>
  );
}

export default function EkatraCaseStudyPage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="bg-paper pt-10 md:pt-16 pb-12 md:pb-20">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink/60"
          >
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span aria-hidden className="mx-2">
              ›
            </span>
            <Link href="/work" className="hover:text-ink transition-colors">
              Work
            </Link>
            <span aria-hidden className="mx-2">
              ›
            </span>
            <span className="text-ink">Ekatra</span>
          </nav>

          <FadeUp className="mt-12">
            <p className="inline-flex items-center gap-2 border border-ink rounded-full py-2 px-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink">
              <span aria-hidden className="text-accent">
                ★
              </span>
              Shark Tank India · Season 3
            </p>

            <h1
              className="mt-8 font-display font-normal text-ink text-balance"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
                maxWidth: "22ch",
              }}
            >
              How Ekatra went from kitchen experiment to{" "}
              <em className="italic">Shark Tank India</em> in 7 months.
            </h1>

            <ul className="mt-8 flex flex-wrap gap-3 list-none">
              {[
                "Industry · D2C Food & Beverage",
                "Services · Performance / Shopify / Social / SEO",
                "Timeline · 7 months",
              ].map((chip) => (
                <li
                  key={chip}
                  className="border border-bone py-2 px-3 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/80"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </FadeUp>
        </Container>

        <FadeUp className="mt-12 md:mt-16">
          <div className="relative w-full aspect-[16/9] md:aspect-[16/7] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136"
              alt="[REAL-PHOTO-NEEDED: Ekatra hero — Shark Tank still or styled product shot]"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </FadeUp>
      </section>

      {/* 2. KEY RESULTS BAR */}
      <section
        aria-label="Key results"
        className="bg-ink text-paper py-16 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0">
            {KEY_STATS.map((s, i) => (
              <div
                key={s.label}
                className={`text-center lg:px-6 ${
                  i < KEY_STATS.length - 1
                    ? "lg:border-r lg:border-paper/15"
                    : ""
                }`}
              >
                <p
                  aria-label={`${s.value} ${s.label}`}
                  className="font-display font-normal text-paper leading-none tracking-[-0.02em] text-[40px] md:text-[56px]"
                >
                  {s.value}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-paper/60">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. CLIENT BLOCK */}
      <section className="bg-paper py-20 md:py-32">
        <Container>
          <FadeUp>
            <div className="grid grid-cols-12 gap-8 md:gap-12">
              <div className="col-span-12 md:col-span-7">
                <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
                  About Ekatra
                </p>
                <div className="mt-6 space-y-5 font-body text-[17px] leading-[1.65] text-ink/80 max-w-[60ch]">
                  <p>
                    Ekatra is a kitchen-table D2C brand founded in 2023 making
                    artisanal nut butters and spreads from single-origin Indian
                    ingredients. Founder Aarav Mehta started the company after
                    returning from culinary school in France with a thesis:
                    India&rsquo;s pantry deserved the same craft attention as
                    French dairy or Italian olive oil.
                  </p>
                  <p>
                    When we met Aarav in early 2024, Ekatra was eight months
                    old with a working product, a small but loyal following on
                    Instagram, and a Shopify store doing roughly ₹4 lakhs/month.
                    The product was great. The funnel was broken.
                  </p>
                </div>
              </div>

              <dl className="col-span-12 md:col-span-5 grid grid-cols-2 gap-y-6 gap-x-6 md:border-l md:border-bone md:pl-12 self-start">
                {[
                  ["Industry", "D2C Food & Beverage"],
                  ["Founded", "2023"],
                  ["Founder", "Aarav Mehta"],
                  ["HQ", "Jaipur, India"],
                  ["Website", "ekatra.in"],
                  ["Engagement", "Jan 2024 – present"],
                ].map(([term, def]) => (
                  <div key={term}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/60">
                      {term}
                    </dt>
                    <dd className="mt-1 font-body text-[15px] text-ink">
                      {def}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 4. CHALLENGE */}
      <section className="bg-paper py-20 md:py-32 border-t border-bone">
        <Container>
          <FadeUp>
            <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              The Challenge
            </p>
            <h2
              className="mt-6 font-display font-normal text-ink"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                maxWidth: "20ch",
              }}
            >
              A great product. A broken funnel.
            </h2>
          </FadeUp>

          <div className="mt-12 max-w-[68ch] space-y-6 font-body text-[17px] leading-[1.7] text-ink/80">
            <FadeUp as="p">
              In Q1 2024, Ekatra had a 0.8% conversion rate, a 12% cart-to-
              checkout completion, and a Meta CAC trending toward ₹1,200 against
              an AOV of ₹680. The math was breaking — every new customer cost
              more than they spent.
            </FadeUp>

            <FadeUp as="p">
              The problem wasn&rsquo;t the product or the brand voice. Both
              tested well. The problem was that Ekatra had stitched together a
              starter template, six CRO apps, three retention apps, and a
              checkout flow that asked for nine fields on mobile.
            </FadeUp>

            <FadeUp>
              <blockquote className="my-12 border-l-[4px] border-accent pl-6 font-display italic font-normal text-ink text-[28px] md:text-[32px] leading-[1.25]">
                &ldquo;When Ekatra came to us in early 2024, they had a great
                product, a 0.8% conversion rate, and a Shopify store losing 70%
                of mobile users at checkout.&rdquo;
              </blockquote>
            </FadeUp>

            <FadeUp as="p">
              We had 90 days to fix the funnel and another 60 to scale it before
              Aarav&rsquo;s TV-pitch deadline. Anything less than 2× revenue
              inside that window meant Shark Tank would see the wrong story.
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* 5. APPROACH */}
      <section className="bg-paper py-20 md:py-32">
        <Container>
          <FadeUp>
            <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              The Approach
            </p>
            <h2
              className="mt-6 font-display font-normal text-ink"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                maxWidth: "20ch",
              }}
            >
              Three workstreams. One outcome.
            </h2>
          </FadeUp>

          <div className="mt-16 space-y-20 md:space-y-32">
            {[
              {
                eyebrow: "01 — Funnel",
                title: "Rebuilding the funnel",
                body: "We replaced their template with a custom theme built on Dawn fundamentals — Shopify's native shell, stripped of the 14 apps slowing it down. Mobile checkout dropped from 9 fields to 4, and cart-page friction (size pickers, upsells, address autocomplete) was rebuilt to actually work on a 5-year-old Android. Mobile conversion rate jumped from 0.8% to 2.6% in five weeks. AOV moved 18% on cart-page bundles alone.",
                imageSrc:
                  "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
                imageAlt:
                  "[REAL-PHOTO-NEEDED: Shopify rebuild — workspace or device mockup]",
                reverse: false,
              },
              {
                eyebrow: "02 — Creative",
                title: "Performance creative that worked",
                body: "We shot 11 UGC concepts in one weekend — real customers, their kitchens, no studio. Three of the eleven became Ekatra's hero creative for the next two quarters. We restructured the ad account around concept clusters (kitchen-story, ingredient-origin, gifting), killed seven legacy campaigns, and rebuilt attribution with server-side CAPI before launching. Meta CAC dropped from ₹1,180 to ₹740 within 90 days. Blended ROAS settled at 3.4 across the next six months.",
                imageSrc:
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
                imageAlt:
                  "[REAL-PHOTO-NEEDED: Meta ads dashboard or creative mood board]",
                reverse: true,
              },
              {
                eyebrow: "03 — Story",
                title: "Founder-led content for the pitch",
                body: "Aarav's story — culinary-school return, single-origin sourcing, Tier-2 founder building a Tier-1 brand — was the most underused asset in the company. We built a six-month LinkedIn cadence around his pitch deck, the founder journey, and category education. By month four, three trade publications had picked up his story; by month six, Shark Tank had reached out. Four inbound PR features, 38,000 LinkedIn followers, and an unsolicited invite to pitch on Shark Tank India Season 3.",
                imageSrc:
                  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
                imageAlt:
                  "[REAL-PHOTO-NEEDED: Founder portrait or editorial scene from PR feature]",
                reverse: false,
              },
            ].map((step) => (
              <FadeUp key={step.title}>
                <div
                  className={`grid grid-cols-12 gap-8 md:gap-12 items-center ${
                    step.reverse ? "" : ""
                  }`}
                >
                  <div
                    className={`col-span-12 md:col-span-6 ${
                      step.reverse ? "md:order-2" : ""
                    }`}
                  >
                    <div className="group relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={step.imageSrc}
                        alt={step.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover grayscale transition-[filter] duration-[600ms] ease-out group-hover:grayscale-0"
                      />
                    </div>
                  </div>
                  <div
                    className={`col-span-12 md:col-span-6 ${
                      step.reverse ? "md:order-1" : ""
                    }`}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                      {step.eyebrow}
                    </p>
                    <h3
                      className="mt-3 font-display text-ink font-semibold leading-[1.1]"
                      style={{
                        fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-4 font-body text-[16px] leading-[1.65] text-ink/80 max-w-[52ch]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. RESULTS */}
      <section className="bg-paper py-20 md:py-32 border-t border-bone">
        <Container>
          <FadeUp>
            <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              The Results
            </p>
            <h2
              className="mt-6 font-display font-normal text-ink"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
              }}
            >
              90 days in. Then it scaled.
            </h2>
          </FadeUp>

          <FadeUp>
            <div className="mt-12 grid grid-cols-12 gap-8 md:gap-12">
              <table className="col-span-12 md:col-span-6 w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-ink">
                    <th
                      scope="col"
                      className="py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60"
                    >
                      Metric
                    </th>
                    <th
                      scope="col"
                      className="py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60"
                    >
                      Before
                    </th>
                    <th
                      scope="col"
                      className="py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-accent"
                    >
                      After
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RESULTS_TABLE.map((row) => (
                    <tr key={row.label} className="border-b border-bone">
                      <th
                        scope="row"
                        className="py-5 pr-4 font-body text-[15px] font-medium text-ink text-left"
                      >
                        {row.label}
                      </th>
                      <td className="py-5 pr-4 font-mono text-[14px] text-ink/60">
                        {row.before}
                      </td>
                      <td className="py-5 font-display text-[20px] md:text-[24px] font-semibold text-accent">
                        {row.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="col-span-12 md:col-span-6 space-y-6">
                {[
                  { caption: "Monthly revenue, Jan–Oct 2024", accent: true },
                  { caption: "Conversion rate, Jan–Oct 2024", accent: false },
                  { caption: "Meta blended ROAS, Jan–Oct 2024", accent: true },
                ].map((c) => (
                  <figure key={c.caption} className="border-t border-bone pt-4">
                    <ChartCurve accent={c.accent} />
                    <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/60">
                      {c.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp>
            <blockquote
              className="mt-16 mx-auto max-w-[68ch] text-center font-display italic font-normal text-ink"
              style={{
                fontSize: "clamp(1.5rem, 2.5vw, 1.75rem)",
                lineHeight: 1.35,
                letterSpacing: "-0.015em",
              }}
            >
              &ldquo;By month seven, Ekatra was a different company. The product
              hadn&rsquo;t changed. The funnel, the creative, and the story
              had.&rdquo;
            </blockquote>
          </FadeUp>
        </Container>
      </section>

      {/* 7. THE SHARK TANK MOMENT */}
      <section className="bg-ink text-paper py-20 md:py-32">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-12 gap-8 md:gap-12 items-center">
            <FadeUp className="col-span-12 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                ★ The Moment
              </p>
              <h2
                className="mt-6 font-display font-normal text-paper"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 4rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.025em",
                  maxWidth: "16ch",
                }}
              >
                Pitch day at Sony BKC, Mumbai.
              </h2>
              <div className="mt-8 space-y-5 font-body text-[17px] leading-[1.65] text-paper/80 max-w-[60ch]">
                <p>
                  October 2024, Sony BKC studios. Aarav and his co-founder Riya
                  pitched Ekatra for 47 minutes — the longest pitch of the day.
                  They walked in asking for ₹50L at a ₹5cr valuation. They
                  walked out with two interested sharks, an offer at ₹40L for
                  15% (₹2.67cr valuation), and 24 hours to decide.
                </p>
                <p>
                  They turned the deal down. Not because the equity was wrong —
                  the math made sense — but because the cap-table dilution would
                  have killed a Series A conversation Aarav had been quietly
                  building with an Indian growth fund for three months. The
                  unaired story is the one founders rarely tell: not every Shark
                  Tank pitch ends in a yes. Some end in a better no.
                </p>
              </div>
            </FadeUp>

            <FadeUp className="col-span-12 lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c"
                  alt="[REAL-PHOTO-NEEDED: Shark Tank India set photo or behind-the-scenes shot]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 8. FOUNDER QUOTE */}
      <section className="bg-paper py-20 md:py-32">
        <Container>
          <FadeUp>
            <div className="max-w-[820px] mx-auto text-center">
              <div className="relative w-[120px] h-[120px] mx-auto rounded-full overflow-hidden bg-bone">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
                  alt="[REAL-PHOTO-NEEDED: Aarav Mehta — founder headshot]"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>

              <blockquote
                className="mt-10 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(1.5rem, 2.4vw, 1.75rem)",
                  lineHeight: 1.4,
                  letterSpacing: "-0.015em",
                  maxWidth: "60ch",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                &ldquo;They didn&rsquo;t just run our ads. They rebuilt our
                entire funnel, shot our creative, ghost-wrote my LinkedIn for
                three months, and shipped it all in 90 days. ROAS doubled in
                month two, and we were on Shark Tank seven months later.
                I&rsquo;d hire them again tomorrow.&rdquo;
              </blockquote>

              <div className="mt-8 flex items-center justify-center gap-3">
                <p className="font-body text-[15px] font-semibold text-ink">
                  Aarav Mehta
                </p>
                <span aria-hidden className="text-ink/30">
                  ·
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink/60">
                  Founder, Ekatra
                </p>
                <Link
                  href="#"
                  aria-label="Aarav Mehta on LinkedIn"
                  className="grid place-items-center w-11 h-11 text-ink/40 hover:text-ink transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <LinkedInIcon />
                </Link>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 9. SERVICES USED */}
      <section className="bg-paper py-12 md:py-16 border-y border-bone">
        <Container>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
            Services used on this engagement
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3 list-none">
            {SERVICE_CHIPS.map((chip) => (
              <li key={chip.href}>
                <Link
                  href={chip.href}
                  className="inline-flex items-center min-h-[44px] border border-ink py-2 px-4 font-mono text-[12px] uppercase tracking-[0.04em] text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {chip.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 10. NEXT CASE STUDY + FINAL CTA */}
      <section className="bg-paper py-20 md:py-32">
        <Container>
          <div className="grid grid-cols-12 gap-8 md:gap-12 items-stretch">
            <FadeUp className="col-span-12 md:col-span-7">
              <Link
                href="/work"
                aria-label="View all case studies"
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
                  Next up
                </p>
                <h3
                  className="mt-3 font-display font-normal text-ink leading-[1.0]"
                  style={{
                    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Northern Store — ₹0 → ₹2cr ARR in 11 months.
                </h3>
                <p className="mt-4 font-body text-[15px] text-ink/70 max-w-[52ch]">
                  How we built a category-defining men&rsquo;s grooming brand
                  from launch to profitable ARR in under a year.
                </p>
                <p className="mt-6 font-body text-[14px] font-medium text-ink underline underline-offset-4 inline-flex items-center transition-colors duration-200 ease-out group-hover:text-accent">
                  See all case studies
                  <span
                    aria-hidden
                    className="ml-1 inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </p>
              </Link>
            </FadeUp>

            <FadeUp className="col-span-12 md:col-span-5">
              <div className="border-t border-ink pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12 h-full flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
                    Got a similar growth problem?
                  </p>
                  <p
                    className="mt-3 font-display italic font-normal text-ink"
                    style={{
                      fontSize: "clamp(1.5rem, 2.5vw, 1.875rem)",
                      lineHeight: 1.25,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Let&rsquo;s map your version of this story.
                  </p>
                </div>
                <div className="mt-8">
                  <Button href="/contact" variant="primary">
                    Book a 20-min call
                    <span aria-hidden className="ml-1">
                      →
                    </span>
                  </Button>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
