"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { SITE_URL } from "@/lib/seo";

type Post = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  datePublished: string;
  imageSrc: string;
  imageAlt: string;
  avatarSrc: string;
  avatarAlt: string;
};

const POSTS: Post[] = [
  {
    slug: "meta-roas-lying-to-you",
    title: "Why your Meta ROAS is lying to you",
    category: "Performance Marketing",
    readTime: "7 min",
    author: "Vikram Singh",
    date: "May 2026",
    datePublished: "2026-05-04",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    imageAlt: "[REAL-PHOTO-NEEDED: blog hero — Meta ROAS dashboard]",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    avatarAlt: "[REAL-PHOTO-NEEDED: Vikram Singh author photo]",
  },
  {
    slug: "shopify-checkout-audit",
    title: "The Shopify checkout audit we run on every new client",
    category: "Shopify",
    readTime: "9 min",
    author: "Aanya Rao",
    date: "Apr 2026",
    datePublished: "2026-04-18",
    imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    imageAlt: "[REAL-PHOTO-NEEDED: blog hero — Shopify checkout workspace]",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    avatarAlt: "[REAL-PHOTO-NEEDED: Aanya Rao author photo]",
  },
  {
    slug: "d2c-shark-tank-india",
    title: "How we got a D2C brand on Shark Tank India",
    category: "Case Study",
    readTime: "12 min",
    author: "Vikram Singh",
    date: "Mar 2026",
    datePublished: "2026-03-22",
    imageSrc: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    imageAlt: "[REAL-PHOTO-NEEDED: blog hero — Shark Tank India scene]",
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    avatarAlt: "[REAL-PHOTO-NEEDED: Vikram Singh author photo]",
  },
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function buildBlogJsonLd(posts: Post[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blog/${p.slug}`,
        headline: p.title,
        datePublished: p.datePublished,
        author: {
          "@type": "Person",
          name: p.author,
        },
        publisher: {
          "@type": "Organization",
          name: "Digital Whopper",
          url: SITE_URL,
        },
        articleSection: p.category,
      },
    })),
  };
}

export function BlogPreview() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".blog-card", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".blog-card",
        { opacity: 0, y: 20 },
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

  const jsonLd = buildBlogJsonLd(POSTS);

  return (
    <section
      ref={rootRef}
      aria-labelledby="blog-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              08 — Field notes
            </p>
            <h2
              id="blog-heading"
              className="mt-6 font-display font-normal text-ink text-balance"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.75rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
              }}
            >
              {"Writing on D2C, ads, and "}
              <em className="italic">compounding growth</em>.
            </h2>
          </div>

          <Link
            href="/blog"
            className="group/cta self-start md:self-auto inline-flex items-center font-body text-[14px] font-medium text-ink underline underline-offset-4 transition-colors duration-200 ease-out hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            All articles
            <span
              aria-hidden
              className="ml-1 inline-block transition-transform duration-200 ease-out group-hover/cta:translate-x-[6px]"
            >
              →
            </span>
          </Link>
        </div>

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 list-none">
          {POSTS.map((post) => (
            <li key={post.slug} className="blog-card opacity-0">
              <article>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read: ${post.title}`}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover grayscale transition-[filter] duration-[600ms] ease-out group-hover:grayscale-0"
                    />
                  </div>

                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/60">
                    {post.category} · {post.readTime}
                  </p>

                  <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.2] tracking-tight text-ink line-clamp-2 transition-colors duration-200 ease-out group-hover:text-accent">
                    {post.title}
                  </h3>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 bg-bone">
                      <Image
                        src={post.avatarSrc}
                        alt={post.avatarAlt}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <p className="font-body text-[13px] leading-tight text-ink/75">
                      {post.author}
                    </p>
                    <span className="ml-auto font-mono text-[11px] tracking-[0.04em] text-ink/50">
                      {post.date}
                    </span>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
