import Link from "next/link";
import { McwFaqAccordion } from "@/components/mobile-carwash/McwFaqAccordion";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import { McwInnerHero } from "@/components/mobile-carwash/McwInnerHero";
import { McwSection } from "@/components/mobile-carwash/McwMotion";
import { MCW_FAQ } from "@/lib/mobile-carwash/faq";
import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

export const metadata = {
  title: "FAQ — Mobile CarWash",
  description:
    "Questions fréquentes : zone d’intervention, tarifs, durée, réservation dans le Var.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MCW_FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function MobileCarWashFaqPage() {
  const hero = MCW_IMAGES.innerPages.faq;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div>
        <McwInnerHero
          src={hero.src}
          alt={hero.alt}
          title="Questions fréquentes"
          description="Réponses rapides sur les déplacements, les tarifs et la réservation. Besoin d’un devis précis ? Réservez en ligne ou appelez-nous."
          breadcrumbs={[
            { href: "/mobile-carwash", label: "Accueil" },
            { href: "/mobile-carwash/faq", label: "FAQ" },
          ]}
        />

        <McwSection motion="fadeUp" className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="mb-8 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-zinc-500">
                Pour un devis sur mesure :{" "}
                <Link
                  href="/mobile-carwash/reservation"
                  className="font-medium text-[#6b8cc4] hover:text-[#8eb4e8]"
                >
                  réservation en ligne
                </Link>{" "}
                ou{" "}
                <a href="tel:+33664896063" className="font-medium text-[#85c28b]">
                  06 64 89 60 63
                </a>
                .
              </p>
              <McwGradientCta
                text="Réserver"
                linkUrl="/mobile-carwash/reservation"
                openInNewTab={false}
                shape="pill"
                size="sm"
                className="justify-center"
              />
            </div>

            <McwFaqAccordion items={MCW_FAQ} />

            <p className="mt-12 text-center text-sm text-zinc-500">
              <Link
                href="/mobile-carwash"
                className="text-[#6b8cc4] transition hover:text-[#8eb4e8]"
              >
                ← Accueil Mobile CarWash
              </Link>
            </p>
          </div>
        </McwSection>
      </div>
    </>
  );
}
