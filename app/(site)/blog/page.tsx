import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Field notes — Writing on D2C, ads, and compounding growth",
  description:
    "Practical essays on D2C marketing, performance creative, Shopify, and the work that compounds over 12+ months.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <Container className="py-20 md:py-32">
      <Eyebrow>Field notes</Eyebrow>
      <SectionHeading as="h1" className="mt-4">
        Blog
      </SectionHeading>
      <p className="mt-6 text-body-lg text-ink/70 max-w-xl">
        Blog index scaffold.
      </p>
    </Container>
  );
}
