import Link from "next/link";
import { notFound } from "next/navigation";
import { McwServiceCityImageIntro } from "@/components/mobile-carwash/McwServiceHubSections";
import { McwFaqAccordion } from "@/components/mobile-carwash/McwFaqAccordion";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import { McwInnerHero } from "@/components/mobile-carwash/McwInnerHero";
import { McwSection } from "@/components/mobile-carwash/McwMotion";
import { getCityBySlug } from "@/lib/mobile-carwash/cities";
import { serializeFaqPageJsonLd } from "@/lib/mobile-carwash/json-ld-faq";
import { getServiceCityFaq } from "@/lib/mobile-carwash/service-faq";
import {
  getAllServiceCityParams,
  getServiceBySlug,
  MCW_SERVICES,
  type McwServiceSlug,
} from "@/lib/mobile-carwash/services";
import { getZoneServiceDetailHero } from "@/lib/mobile-carwash/zone-card-images";
import type { Metadata } from "next";

type Props = { params: Promise<{ serviceSlug: string; citySlug: string }> };

export async function generateStaticParams() {
  return getAllServiceCityParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { serviceSlug, citySlug } = await params;
  const city = getCityBySlug(citySlug);
  const service = getServiceBySlug(serviceSlug);
  if (!city || !service) return { title: "Prestation — Mobile CarWash" };
  const title = `${service.title(city.name)} — Mobile CarWash`;
  return {
    title,
    description: service.metaDescription(city),
    keywords: [
      service.hubTitle,
      city.name,
      `Var ${city.dept}`,
      "à domicile",
      "Mobile CarWash",
    ],
    openGraph: {
      title,
      description: service.metaDescription(city),
    },
  };
}

export default async function MobileCarWashServiceCityPage({ params }: Props) {
  const { serviceSlug, citySlug } = await params;
  const city = getCityBySlug(citySlug);
  const service = getServiceBySlug(serviceSlug);
  if (!city || !service) notFound();

  const hero = getZoneServiceDetailHero(service.slug as McwServiceSlug);
  const paragraphs = service.paragraphs(city);
  const localExtra = service.citySeoParagraphs(city);
  const reservationHref = `/mobile-carwash/reservation?ville=${encodeURIComponent(city.slug)}&prestation=${encodeURIComponent(service.reservationKey)}`;

  const otherServices = MCW_SERVICES.filter((s) => s.slug !== service.slug);
  const faqItems = getServiceCityFaq(service.slug as McwServiceSlug, city);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeFaqPageJsonLd(faqItems),
        }}
      />

      <McwInnerHero
        src={hero.src}
        alt={hero.alt}
        title={service.title(city.name)}
        description={`Intervention dans le Var (${city.dept}) — ${service.hubLead}`}
        breadcrumbs={[
          { href: "/mobile-carwash", label: "Accueil" },
          { href: "/mobile-carwash/services", label: "Prestations" },
          {
            href: `/mobile-carwash/services/${service.slug}`,
            label: service.shortLabel,
          },
        ]}
      />

      <McwSection motion="fadeUp" className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <McwServiceCityImageIntro
            image={service.hubBodyImage}
            paragraphs={paragraphs}
          />

          <h2 className="mcw-section-title mt-14 font-bold text-white">
            {`${service.hubTitle} — précisions pour ${city.name}`}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-400">
            {localExtra.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/mobile-carwash/services"
              className="text-center text-sm text-[#6b8cc4] transition hover:text-[#8eb4e8] sm:text-left"
            >
              ← Toutes les prestations
            </Link>
            <McwGradientCta
              text={`Réserver : ${service.shortLabel}`}
              linkUrl={reservationHref}
              openInNewTab={false}
              shape="pill"
              className="justify-center sm:min-w-[240px]"
            />
            <a
              href="tel:+33664896063"
              className="inline-flex justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-medium text-zinc-200 transition hover:bg-white/5"
            >
              06 64 89 60 63
            </a>
          </div>

          <div className="mt-14 rounded-2xl border border-white/10 bg-zinc-900/35 p-6">
            <p className="text-sm font-medium text-zinc-200">
              Autres prestations à {city.name}
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {otherServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/mobile-carwash/services/${s.slug}/${city.slug}`}
                    className="text-[#6b8cc4] transition hover:text-[#8eb4e8]"
                  >
                    {s.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 border-t border-white/10 pt-12">
            <h2 className="mcw-section-title text-center font-bold text-white">
              Questions fréquentes — {city.name}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-sm text-zinc-500">
              Réponses adaptées à votre commune ({city.dept}). Pour une question
              plus générale, voir aussi la{" "}
              <Link
                href={`/mobile-carwash/services/${service.slug}`}
                className="text-[#6b8cc4] hover:text-[#8eb4e8]"
              >
                page {service.hubTitle}
              </Link>
              .
            </p>
            <div className="mt-8">
              <McwFaqAccordion items={faqItems} />
            </div>
          </div>

          <p className="mt-12 flex flex-wrap gap-x-2 gap-y-1 text-sm text-zinc-500">
            <Link
              href="/mobile-carwash/services"
              className="text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              ← Toutes les prestations
            </Link>
            <span aria-hidden>·</span>
            <Link
              href={`/mobile-carwash/services/${service.slug}`}
              className="text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              Autres communes : {service.shortLabel}
            </Link>
            <span aria-hidden>·</span>
            <Link
              href="/mobile-carwash"
              className="text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              Accueil
            </Link>
          </p>
        </div>
      </McwSection>
    </article>
  );
}
