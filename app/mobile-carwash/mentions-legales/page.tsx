import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — Mobile CarWash",
  description:
    "Informations légales sur l’éditeur du site Mobile CarWash, hébergement et propriété intellectuelle.",
};

export default function MobileCarWashMentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-white">Mentions légales</h1>
      <div className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-400">
        <section>
          <h2 className="text-lg font-semibold text-white">1. Éditeur du site</h2>
          <p className="mt-3">
            <strong className="text-zinc-300">Raison sociale :</strong> Mobile CarWash
            <br />
            <strong className="text-zinc-300">Adresse :</strong> 31 rue Chevalier
            Paul, 83000 Toulon, France
            <br />
            <strong className="text-zinc-300">Téléphone :</strong>{" "}
            <a href="tel:+33664896063" className="text-[#6b8cc4]">
              06 64 89 60 63
            </a>
            <br />
            <strong className="text-zinc-300">SIRET :</strong>{" "}
            <span className="text-amber-200/90">[à compléter]</span>
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">
            2. Directeur de la publication
          </h2>
          <p className="mt-3">
            Le directeur de la publication est le représentant légal de
            l’entreprise Mobile CarWash.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">3. Hébergement</h2>
          <p className="mt-3">
            Le site est hébergé par le prestataire technique utilisé pour le
            déploiement (ex. Vercel Inc. ou autre) —{" "}
            <span className="text-amber-200/90">
              [compléter le nom et l’adresse de l’hébergeur]
            </span>
            .
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">
            4. Propriété intellectuelle
          </h2>
          <p className="mt-3">
            L’ensemble des contenus présents sur ce site (textes, visuels,
            logo, structure) est la propriété de Mobile CarWash ou fait l’objet
            d’une autorisation d’utilisation. Toute reproduction non autorisée
            est interdite.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">
            5. Limitation de responsabilité
          </h2>
          <p className="mt-3">
            Les informations publiées le sont à titre indicatif. Mobile CarWash
            s’efforce d’en assurer l’exactitude mais ne saurait être tenu
            responsable d’erreurs ou d’omissions, ni des dommages liés à
            l’usage du site.
          </p>
        </section>
      </div>
      <p className="mt-12 text-sm">
        <Link href="/mobile-carwash" className="text-[#6b8cc4] hover:text-[#8eb4e8]">
          ← Accueil
        </Link>
      </p>
    </div>
  );
}
