import Link from "next/link";
import { notFound } from "next/navigation";
import { McwFaqAccordion } from "@/components/mobile-carwash/McwFaqAccordion";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import { McwInnerHero } from "@/components/mobile-carwash/McwInnerHero";
import { McwSection } from "@/components/mobile-carwash/McwMotion";
import {
  McwServiceHubImageIntro,
  McwServiceHubIncludes,
} from "@/components/mobile-carwash/McwServiceHubSections";
import { McwServiceCityGrid } from "@/components/mobile-carwash/McwServiceCityGrid";
import { serializeFaqPageJsonLd } from "@/lib/mobile-carwash/json-ld-faq";
import { getServiceHubFaq } from "@/lib/mobile-carwash/service-faq";
import {
  getServiceBySlug,
  MCW_SERVICE_SLUGS,
  type McwServiceSlug,
} from "@/lib/mobile-carwash/services";
import { getZoneServiceDetailHero } from "@/lib/mobile-carwash/zone-card-images";
import type { Metadata } from "next";

type Props = { params: Promise<{ serviceSlug: string }> };

export async function generateStaticParams() {
  return MCW_SERVICE_SLUGS.map((serviceSlug) => ({ serviceSlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);
  if (!service) return { title: "Prestation — Mobile CarWash" };
  return {
    title: `${service.hubTitle} — Mobile CarWash`,
    description: service.metaDescriptionHub,
    keywords: [
      service.hubTitle,
      "Var",
      "à domicile",
      "Mobile CarWash",
      "lavage auto",
      "nettoyage véhicule",
    ],
  };
}

export default async function MobileCarWashServiceHubPage({ params }: Props) {
  const { serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);
  if (!service) notFound();

  const hero = getZoneServiceDetailHero(service.slug as McwServiceSlug);
  const faqItems = getServiceHubFaq(service.slug as McwServiceSlug);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeFaqPageJsonLd(faqItems),
        }}
      />

      <McwInnerHero
        src={hero.src}
        alt={hero.alt}
        title={service.hubTitle}
        description={service.hubLead}
        breadcrumbs={[
          { href: "/mobile-carwash", label: "Accueil" },
          { href: "/mobile-carwash/services", label: "Prestations" },
        ]}
      />

      <McwSection motion="fadeUp" className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <McwServiceHubImageIntro service={service} />

          <div className="mt-12 lg:mt-16">
            <McwServiceHubIncludes
              title={service.hubIncludesTitle}
              items={service.hubIncludes}
            />
          </div>

          <h2 className="mcw-section-title mt-14 font-bold text-white">
            {`En savoir plus : ${service.hubTitle}`}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-400">
            {service.hubSeoParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
            <Link
              href="/mobile-carwash/services"
              className="text-sm text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              ← Toutes les prestations
            </Link>
            <McwGradientCta
              text="Réserver"
              linkUrl="/mobile-carwash/reservation"
              openInNewTab={false}
              shape="pill"
              className="justify-center sm:min-w-[220px]"
            />
          </div>
        </div>
      </McwSection>

      <McwSection
        motion="fadeUp"
        className="border-t border-white/10 py-14 md:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            Questions fréquentes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-zinc-500">
            Réponses sur le déroulé, les communes et la réservation avant de choisir
            votre commune ci-dessous.
          </p>
          <div className="mt-10">
            <McwFaqAccordion items={faqItems} />
          </div>
        </div>
      </McwSection>

      <McwSection
        motion="fadeUp"
        className="border-t border-white/10 py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            Zone d’intervention
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-zinc-400">
            Cliquez sur votre commune pour ouvrir la page correspondant à cette
            prestation dans votre ville.
          </p>
          <div className="mt-12">
            <McwServiceCityGrid serviceSlug={service.slug} />
          </div>
        </div>
      </McwSection>
    </div>
  );
}
