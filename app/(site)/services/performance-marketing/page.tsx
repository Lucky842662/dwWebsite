import type { Metadata } from "next";
import { findService } from "@/lib/services-data";
import { pageMeta, serviceJsonLd } from "@/lib/seo";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import Script from "next/script";

const svc = findService("performance-marketing")!;

export const metadata: Metadata = pageMeta({
  title: svc.metaTitle,
  description: svc.metaDescription,
  path: "/services/performance-marketing",
});

export default function PerformanceMarketingPage() {
  const jsonLd = serviceJsonLd({
    name: svc.title,
    description: svc.metaDescription,
    slug: "performance-marketing",
  });

  return (
    <>
      <ServiceDetail svc={svc} />
      <Script
        id="ld-performance-marketing-service"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
