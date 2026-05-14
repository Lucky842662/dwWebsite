import type { Metadata } from "next";
import { findService } from "@/lib/services-data";
import { pageMeta, serviceJsonLd } from "@/lib/seo";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import Script from "next/script";

const svc = findService("app-development")!;

export const metadata: Metadata = pageMeta({
  title: svc.metaTitle,
  description: svc.metaDescription,
  path: "/services/app-development",
});

export default function AppDevelopmentPage() {
  const jsonLd = serviceJsonLd({
    name: svc.title,
    description: svc.metaDescription,
    slug: "app-development",
  });

  return (
    <>
      <ServiceDetail svc={svc} />
      <Script
        id="ld-app-development-service"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
