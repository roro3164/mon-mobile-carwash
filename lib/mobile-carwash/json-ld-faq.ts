import type { McwServiceFaqItem } from "@/lib/mobile-carwash/service-faq";

/** Données structurées FAQ (Google rich results) — stringifier côté serveur uniquement. */
export function serializeFaqPageJsonLd(items: McwServiceFaqItem[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  });
}
