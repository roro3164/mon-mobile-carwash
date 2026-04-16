import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Briefcase,
  Clock,
  Headphones,
  Leaf,
  Sparkles,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/mobile-carwash/BeforeAfterSlider";
import { McwHeroBackdrop } from "@/components/mobile-carwash/McwHeroBackdrop";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import {
  McwFooter,
  McwHeroPanel,
  McwSection,
  McwStagger,
  McwStaggerItem,
} from "@/components/mobile-carwash/McwMotion";
import { McwFullWidthBanner } from "@/components/mobile-carwash/McwFullWidthBanner";
import { McwPrestationCard } from "@/components/mobile-carwash/McwPrestationCard";
import { McwShowcaseStrip } from "@/components/mobile-carwash/McwShowcaseStrip";
import { McwStoryWithPhoto } from "@/components/mobile-carwash/McwStoryWithPhoto";
import { McwBlogPostCard } from "@/components/mobile-carwash/McwBlogPostCard";
import { McwReviewsTicker } from "@/components/mobile-carwash/McwReviewsTicker";
import { McwTrustKpiValue } from "@/components/mobile-carwash/McwTrustKpiValue";
import { MCW_BLOG_POSTS } from "@/lib/mobile-carwash/blog-posts";
import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";
import {
  avisSection,
  b2bSection,
  blogSectionIntro,
  beforeAfterIntro,
  contactCta,
  footerTagline,
  hero,
  howItWorks,
  packs,
  prestationCards,
  prestationsIntro,
  showcaseEyebrow,
  storySection,
  trustStripKpis,
  whyUsItems,
  whyUsSectionIntro,
} from "@/lib/mobile-carwash/home-copy";

const IMG_HERO = MCW_IMAGES.hero;
const HERO_VIDEO = "/mobile-carwash/Nettoyage_voiture_chiffon_seul.mp4";
const [BANNER_A, BANNER_B] = MCW_IMAGES.sectionBanners;

const WHY_US_ICONS = [Clock, BadgeCheck, Leaf, Briefcase, Sparkles, Headphones] as const;

/** Dossier `public/mobile-carwash/photo avantApres/` */
const MCW_AVANT_APRES_BASE = "/mobile-carwash/photo%20avantApres";

const BEFORE_AFTER_PAIRS = [
  {
    beforeSrc: `${MCW_AVANT_APRES_BASE}/coffreApres.jpg`,
    afterSrc: `${MCW_AVANT_APRES_BASE}/coffreAvant.jpg`,
    beforeAlt: "Coffre avant nettoyage",
    afterAlt: "Coffre après nettoyage",
  },
  {
    beforeSrc: `${MCW_AVANT_APRES_BASE}/voitureAvant.jpg`,
    afterSrc: `${MCW_AVANT_APRES_BASE}/voitureApres.jpg`,
    beforeAlt: "Intérieur véhicule avant",
    afterAlt: "Intérieur véhicule après",
  },
  {
    beforeSrc: `${MCW_AVANT_APRES_BASE}/volantAVANT.png`,
    afterSrc: `${MCW_AVANT_APRES_BASE}/VolantApres.jpg`,
    beforeAlt: "Volant avant nettoyage",
    afterAlt: "Volant après nettoyage",
  },
] as const;

export default function MobileCarWashPage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <McwHeroBackdrop videoSrc={HERO_VIDEO} posterSrc={IMG_HERO} />
        </div>
        <div className="relative mr-auto flex min-h-[78vh] w-full max-w-6xl flex-col items-start justify-center px-4 py-20 sm:px-6 sm:py-24 md:ml-4 lg:ml-6 xl:ml-8">
          <McwHeroPanel>
            <p className="inline-flex rounded-full border border-[#85c28b]/35 bg-[#85c28b]/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#c8e8cc]">
              {hero.badge}
            </p>
            <h1 className="mt-5 max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-200/95">
              {hero.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <McwGradientCta
                text="Réserver"
                linkUrl="/mobile-carwash/reservation"
                openInNewTab={false}
                shape="pill"
              />
              <a
                href="#packs"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                Voir les packs
              </a>
            </div>
          </McwHeroPanel>
        </div>
      </section>

      <McwSection className="border-b border-white/10 bg-black/55 py-12 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <McwStagger className="flex flex-col divide-y divide-white/15 sm:flex-row sm:divide-x sm:divide-y-0">
            {trustStripKpis.map((s) => (
              <McwStaggerItem
                key={s.label}
                className="flex min-w-0 flex-1 flex-col items-center justify-center px-3 py-6 text-center sm:px-5 sm:py-4"
              >
                <div className="text-2xl font-bold text-white sm:text-3xl">
                  <McwTrustKpiValue value={s.value} />
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-300">
                  {s.label}
                </div>
              </McwStaggerItem>
            ))}
          </McwStagger>
        </div>
      </McwSection>

      <McwSection
        motion="zoom"
        className="border-b border-white/10 py-14 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-[#8eb4e8]">
            {showcaseEyebrow}
          </p>
          <McwShowcaseStrip items={MCW_IMAGES.showcase} />
        </div>
      </McwSection>

      <McwFullWidthBanner src={BANNER_A.src} alt={BANNER_A.alt} />

      <McwSection
        id={storySection.id}
        motion="slideLeft"
        className="scroll-mt-24 border-b border-white/10 py-20"
      >
        <McwStoryWithPhoto
          title={storySection.title}
          paragraphs={storySection.paragraphs}
          imageSrc={MCW_IMAGES.storyTeam.src}
          imageAlt={MCW_IMAGES.storyTeam.alt}
        />
      </McwSection>

      <McwSection
        id="prestations"
        motion="zoom"
        className="scroll-mt-24 border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            Nos prestations
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
            {prestationsIntro}
          </p>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {prestationCards.map((card, i) => (
              <McwPrestationCard key={card.serviceSlug} card={card} index={i} />
            ))}
          </div>
        </div>
      </McwSection>

      <McwFullWidthBanner src={BANNER_B.src} alt={BANNER_B.alt} />

      <McwSection motion="slideRight" className="border-b border-white/10 bg-zinc-800/25 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            Pourquoi nous faire confiance
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-zinc-500">
            {whyUsSectionIntro}
          </p>
          <McwStagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {whyUsItems.map((item, i) => {
              const Icon = WHY_US_ICONS[i];
              return (
                <McwStaggerItem key={item.title}>
                  <div className="flex flex-col gap-4">
                    <span
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#466ea9]/35 bg-gradient-to-br from-[#466ea9]/20 to-[#85c28b]/10 text-[#8eb4e8] shadow-inner shadow-black/20"
                      aria-hidden
                    >
                      {Icon && (
                        <Icon className="h-6 w-6" strokeWidth={1.65} aria-hidden />
                      )}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#8eb4e8]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </McwStaggerItem>
              );
            })}
          </McwStagger>
        </div>
      </McwSection>

      <McwSection motion="slideLeft" className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#466ea9]/25 bg-gradient-to-br from-[#0c1828]/92 to-black/90 p-8 sm:p-12">
            <h2 className="mcw-section-title font-bold text-white">
              {b2bSection.title}
            </h2>
            <p className="mt-4 max-w-3xl text-zinc-400">{b2bSection.intro}</p>
            <ul className="mt-8 space-y-3 text-sm text-zinc-300">
              {b2bSection.bullets.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="text-[#85c28b]">→</span>
                  {line}
                </li>
              ))}
            </ul>
            <Link
              href="/mobile-carwash/reservation"
              className="mt-10 inline-flex rounded-full border border-[#6b8cc4]/50 bg-[#466ea9]/15 px-8 py-3 text-sm font-semibold text-[#c5d9f5] transition hover:bg-[#466ea9]/25"
            >
              {b2bSection.cta}
            </Link>
          </div>
        </div>
      </McwSection>

      <McwSection motion="zoom" className="border-b border-white/10 bg-black/60 py-16 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            {howItWorks.title}
          </h2>
          <McwStagger className="mt-12 grid gap-8 md:grid-cols-3" stagger={0.12}>
            {howItWorks.steps.map((s) => (
              <McwStaggerItem key={s.step}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-zinc-800/30 p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-[#466ea9]/10">
                  <span className="text-3xl font-bold text-[#85c28b]/90">
                    {s.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {s.text}
                  </p>
                </div>
              </McwStaggerItem>
            ))}
          </McwStagger>
        </div>
      </McwSection>

      <McwSection
        id="packs"
        motion="fadeUp"
        className="scroll-mt-24 border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            Choisissez votre pack
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-400">
            Tarifs « à partir de » selon citadine, berline, SUV ou monospace. Un
            panier moyen courant se situe autour de 150 € — le devis définitif
            est confirmé avant l’intervention si le véhicule ou la zone sort
            du standard.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packs.map((pack) => (
              <div
                key={pack.name}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-2 motion-safe:hover:shadow-2xl ${
                  pack.popular
                    ? "border-[#85c28b]/45 bg-[#85c28b]/5 shadow-lg shadow-[#85c28b]/10 motion-safe:hover:border-[#85c28b]/70 motion-safe:hover:shadow-[#85c28b]/25"
                    : "border-white/10 bg-zinc-900/45 backdrop-blur-sm motion-safe:hover:border-[#8eb4e8]/35 motion-safe:hover:shadow-black/45"
                }`}
              >
                {pack.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#85c28b] px-3 py-0.5 text-xs font-semibold text-zinc-900">
                    Le plus demandé
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{pack.name}</h3>
                <p className="mt-2 text-2xl font-semibold text-[#8eb4e8]">
                  {pack.price}
                </p>
                <p className="mt-2 text-xs text-zinc-500">{pack.duration}</p>
                <ul className="mt-6 flex-1 space-y-2 text-sm text-zinc-400">
                  {pack.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[#85c28b]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                {"notIncluded" in pack && pack.notIncluded && (
                  <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-500">
                    <span className="font-medium text-zinc-400">À noter : </span>
                    {pack.notIncluded}
                  </p>
                )}
                <McwGradientCta
                  text="Réserver ce pack"
                  linkUrl="/mobile-carwash/reservation"
                  openInNewTab={false}
                  shape="xl"
                  className="mt-8 w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </McwSection>

      <McwSection
        id="resultats"
        motion="slideRight"
        className="scroll-mt-24 border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">
            Avant / après
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-400">
            {beforeAfterIntro}
          </p>
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6 xl:gap-8">
            {BEFORE_AFTER_PAIRS.map((pair, i) => (
              <BeforeAfterSlider
                key={pair.beforeSrc}
                beforeSrc={pair.beforeSrc}
                afterSrc={pair.afterSrc}
                beforeAlt={pair.beforeAlt}
                afterAlt={pair.afterAlt}
                priority={i === 0}
              />
            ))}
          </div>
        </div>
      </McwSection>

      <McwSection
        id="avis"
        motion="fadeUp"
        className="scroll-mt-24 border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mcw-section-title text-center font-bold text-white">Avis</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-500">
            {avisSection.intro}
          </p>
          <div className="mt-12">
            <McwReviewsTicker reviews={avisSection.reviews} />
          </div>
        </div>
      </McwSection>

      <McwSection
        id="blog"
        motion="slideLeft"
        className="scroll-mt-24 border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="mcw-section-title font-bold text-white">
                Conseils & actualités
              </h2>
              <p className="mt-2 text-sm text-zinc-400">{blogSectionIntro}</p>
            </div>
            <Link
              href="/mobile-carwash/blog"
              className="text-sm font-medium text-[#6b8cc4] hover:text-[#8eb4e8]"
            >
              Voir tout le blog →
            </Link>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {MCW_BLOG_POSTS.slice(0, 2).map((post, i) => (
              <McwBlogPostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </div>
      </McwSection>

      <McwSection id="contact" motion="zoom" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/95 to-black/90 p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h2 className="mcw-section-title font-bold text-white">
                {contactCta.title}
              </h2>
              <p className="mt-4 max-w-xl text-zinc-400">{contactCta.text}</p>
              <p className="mt-6">
                <a
                  href="tel:+33664896063"
                  className="text-xl font-semibold text-[#85c28b] hover:text-[#a5d9ac]"
                >
                  06 64 89 60 63
                </a>
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Lun–Ven 8h–19h · Sam 8h–17h · Dim fermé
              </p>
            </div>
            <div className="mt-8 flex w-full flex-col items-stretch gap-4 sm:items-end lg:mt-0 lg:w-auto">
              <McwGradientCta
                text="Réserver en ligne"
                linkUrl="/mobile-carwash/reservation"
                openInNewTab={false}
                shape="pill"
                size="lg"
                className="w-full justify-center sm:w-auto sm:min-w-[220px]"
              />
              <p className="text-center text-xs text-zinc-500">
                31 rue Chevalier Paul, 83000 Toulon
              </p>
            </div>
          </div>
        </div>
      </McwSection>

      <McwFooter className="border-t border-white/10 bg-black/70 py-10 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center text-sm text-zinc-500 sm:flex-row sm:items-start sm:text-left sm:px-6">
          <div className="flex max-w-sm flex-col items-center sm:items-start">
            <Link
              href="/mobile-carwash"
              className="group inline-flex opacity-95 transition hover:opacity-100"
            >
              <span className="relative block h-10 w-[min(240px,calc(100vw-3rem))] sm:h-11 sm:w-[260px]">
                <Image
                  src="/mobile-carwash/logo.png"
                  alt="Mobile CarWash"
                  fill
                  className="object-contain object-left drop-shadow-[0_0_16px_rgba(70,110,169,0.2)]"
                  sizes="(max-width: 640px) 240px, 260px"
                />
              </span>
            </Link>
            <p className="mt-3 leading-relaxed">{footerTagline}</p>
          </div>
          <div className="max-w-md space-y-2 sm:text-right">
            <div>
              <Link
                href="/mobile-carwash/blog"
                className="text-[#6b8cc4] hover:text-[#8eb4e8]"
              >
                Blog
              </Link>
              {" · "}
              <Link
                href="/mobile-carwash/faq"
                className="text-[#6b8cc4] hover:text-[#8eb4e8]"
              >
                FAQ
              </Link>
              {" · "}
              <Link
                href="/mobile-carwash/mentions-legales"
                className="text-[#6b8cc4] hover:text-[#8eb4e8]"
              >
                Mentions légales
              </Link>
              {" · "}
              <Link
                href="/mobile-carwash/confidentialite"
                className="text-[#6b8cc4] hover:text-[#8eb4e8]"
              >
                Confidentialité
              </Link>
            </div>
            <div>
              Six-Fours, Toulon, Sanary, Bandol, La Ciotat, Ollioules,
              Saint-Tropez… tout le 83 · 06 sur demande.
            </div>
          </div>
        </div>
      </McwFooter>
    </div>
  );
}
