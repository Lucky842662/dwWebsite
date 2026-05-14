import type { Metadata } from "next";
import { findService } from "@/lib/services-data";
import { pageMeta, serviceJsonLd } from "@/lib/seo";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import Script from "next/script";

const svc = findService("social-media")!;

export const metadata: Metadata = pageMeta({
  title: svc.metaTitle,
  description: svc.metaDescription,
  path: "/services/social-media",
});

export default function SocialMediaPage() {
  const jsonLd = serviceJsonLd({
    name: svc.title,
    description: svc.metaDescription,
    slug: "social-media",
  });

  return (
    <>
      <ServiceDetail svc={svc} />
      <Script
        id="ld-social-media-service"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
