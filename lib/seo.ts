import type { Metadata } from "next";
import type {
  AggregateRating,
  Article,
  CreativeWork,
  FAQPage,
  LocalBusiness,
  Organization,
  Service,
  WithContext,
} from "schema-dts";

export const SITE_URL = "https://digitalwhopper.com";
export const SITE_NAME = "Digital Whopper";

export const SOCIAL_URLS = {
  linkedin: "https://www.linkedin.com/company/digital-whopper",
  x: "https://x.com/digitalwhopper",
  instagram: "https://www.instagram.com/digitalwhopper",
  youtube: "https://www.youtube.com/@digitalwhopper",
} as const;

export const organizationJsonLd: WithContext<Organization> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Premium D2C growth agency. Growth partner to a Shark Tank India featured brand.",
  sameAs: [
    SOCIAL_URLS.linkedin,
    SOCIAL_URLS.x,
    SOCIAL_URLS.instagram,
    SOCIAL_URLS.youtube,
  ],
};

export const localBusinessJsonLd: WithContext<LocalBusiness> = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description: "Premium D2C growth agency based in Jaipur, India.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  email: "hello@digitalwhopper.com",
  priceRange: "$$$",
  sameAs: [
    SOCIAL_URLS.linkedin,
    SOCIAL_URLS.x,
    SOCIAL_URLS.instagram,
    SOCIAL_URLS.youtube,
  ],
};

// TODO: Replace with real aggregated review data once review platform is wired (Clutch / Google).
export const aggregateRatingJsonLd: WithContext<AggregateRating> = {
  "@context": "https://schema.org",
  "@type": "AggregateRating",
  itemReviewed: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  ratingValue: "4.9",
  reviewCount: "50",
  bestRating: "5",
  worstRating: "1",
};

export function pageMeta({
  title,
  description,
  path = "/",
  image = "/og-image.png",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url || SITE_URL },
    openGraph: {
      type: "website",
      url: url || SITE_URL,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: SITE_NAME }],
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function serviceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}/services/${slug}`,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: "Worldwide",
  };
}

export function articleJsonLd({
  title,
  description,
  slug,
  author,
  datePublished,
  section,
}: {
  title: string;
  description?: string;
  slug: string;
  author: string;
  datePublished: string;
  section?: string;
}): WithContext<Article> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}/blog/${slug}`,
    datePublished,
    articleSection: section,
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function caseStudyJsonLd({
  title,
  description,
  slug,
  datePublished,
}: {
  title: string;
  description: string;
  slug: string;
  datePublished?: string;
}): WithContext<CreativeWork> {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url: `${SITE_URL}/work/${slug}`,
    datePublished,
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

// Helper for FAQPage schema — call when a FAQ section exists.
// TODO: Wire when a homepage / services-page FAQ block is built.
export function faqJsonLd(
  faqs: { question: string; answer: string }[],
): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
