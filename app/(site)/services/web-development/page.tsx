import type { Metadata } from "next";
import { findService } from "@/lib/services-data";
import { pageMeta, serviceJsonLd } from "@/lib/seo";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import Script from "next/script";

const svc = findService("web-development")!;

export const metadata: Metadata = pageMeta({
  title: svc.metaTitle,
  description: svc.metaDescription,
  path: "/services/web-development",
});

export default function WebDevelopmentPage() {
  const jsonLd = serviceJsonLd({
    name: svc.title,
    description: svc.metaDescription,
    slug: "web-development",
  });

  return (
    <>
      <ServiceDetail svc={svc} />
      <Script
        id="ld-web-development-service"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
