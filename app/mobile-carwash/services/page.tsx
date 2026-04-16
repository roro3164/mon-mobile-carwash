import Link from "next/link";
import { McwInnerHero } from "@/components/mobile-carwash/McwInnerHero";
import { McwSection } from "@/components/mobile-carwash/McwMotion";
import { MCW_SERVICES } from "@/lib/mobile-carwash/services";
import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

export const metadata = {
  title: "Toutes les prestations — Mobile CarWash",
  description:
    "Lavage auto à domicile, optiques, canapés dans le Var : choisissez une prestation, puis votre commune pour le détail et la réservation.",
};

export default function MobileCarWashServicesIndexPage() {
  const hero = MCW_IMAGES.innerPages.zonesIndex;

  return (
    <div>
      <McwInnerHero
        src={hero.src}
        alt={hero.alt}
        title="Toutes les prestations"
        description="Lavage intérieur, optiques, textiles : ouvrez la fiche qui vous intéresse, puis choisissez votre commune pour le détail local et la réservation."
        breadcrumbs={[
          { href: "/mobile-carwash", label: "Accueil" },
          { href: "/mobile-carwash/services", label: "Prestations" },
        ]}
      />

      <McwSection motion="fadeUp" className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ul className="grid gap-6 md:grid-cols-3">
            {MCW_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/mobile-carwash/services/${s.slug}`}
                  className="flex h-full min-h-[220px] flex-col rounded-2xl border border-white/10 bg-zinc-900/50 p-8 shadow-xl shadow-black/25 transition hover:border-[#466ea9]/45"
                >
                  <span className="text-xl font-bold text-white">{s.hubTitle}</span>
                  <span className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                    {s.hubLead}
                  </span>
                  <span className="mt-6 text-sm font-medium text-[#6b8cc4]">
                    En savoir plus →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex justify-center">
            <Link
              href="/mobile-carwash"
              className="text-sm text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              ← Accueil Mobile CarWash
            </Link>
          </div>
        </div>
      </McwSection>
    </div>
  );
}
