import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { LogoWall } from "@/components/sections/LogoWall";
import { Problem } from "@/components/sections/Problem";
import { Services } from "@/components/sections/Services";
import { SharkTankBand } from "@/components/sections/SharkTankBand";
import { Process } from "@/components/sections/Process";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Industries } from "@/components/sections/Industries";
import { BookCallCTA } from "@/components/sections/BookCallCTA";
import { LeadMagnet } from "@/components/sections/LeadMagnet";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { aggregateRatingJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title:
    "Digital Whopper — D2C growth agency. Performance marketing, Shopify, SEO.",
  description:
    "Growth partner to a Shark Tank India featured brand. Performance marketing, Shopify development, and full-funnel content for ambitious D2C founders.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoWall />
      <Problem />
      <Services />
      <SharkTankBand />
      <Process />
      <CaseStudies />
      <Stats />
      <Testimonials />
      <Industries />
      <BookCallCTA />
      <LeadMagnet />
      <BlogPreview />

      {/* TODO: replace placeholder AggregateRating with real review data once Clutch / Google sync is live */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aggregateRatingJsonLd),
        }}
      />
    </>
  );
}
