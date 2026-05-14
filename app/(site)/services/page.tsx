import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICES } from "@/lib/services-data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Services — Performance, Shopify, SEO, social & more",
  description:
    "Six things, done obsessively well: SEO, performance marketing, social media, web development, Shopify, and app development for ambitious D2C founders.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <Container className="py-20 md:py-32">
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
        <span className="text-ink">Services</span>
      </nav>

      <div className="mt-10 max-w-[40ch]">
        <Eyebrow>Services</Eyebrow>
        <h1
          className="mt-4 font-display font-normal text-ink text-balance"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
          }}
        >
          Six things. Done <em className="italic">obsessively</em> well.
        </h1>
        <p className="mt-6 font-body text-[17px] leading-[1.55] text-ink/75 max-w-[56ch]">
          Each engagement is built around outcomes, not retainer hours. Pick a
          service to see what we ship, how we price, and the questions
          founders ask before signing.
        </p>
      </div>

      <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 list-none">
        {SERVICES.map((svc) => (
          <li key={svc.slug}>
            <Link
              href={`/services/${svc.slug}`}
              aria-label={`View ${svc.title} service`}
              className="group block border-t border-ink pt-6 pb-8 transition-colors duration-200 ease-out hover:[&_h2]:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
                {svc.number} / {svc.shortName}
              </p>
              <h2 className="mt-4 font-display text-[28px] md:text-[32px] font-semibold leading-[1.1] tracking-tight text-ink transition-colors">
                {svc.title}
              </h2>
              <p className="mt-3 font-body text-[16px] leading-[1.55] text-ink/75 max-w-[44ch]">
                {svc.outcome}
              </p>
              <p className="mt-6 font-body text-[14px] font-medium text-ink inline-flex items-center underline underline-offset-4">
                Read more
                <span
                  aria-hidden
                  className="ml-1 inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
                >
                  →
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
