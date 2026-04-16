import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Mobile CarWash",
  description:
    "Traitement des données personnelles, formulaire de réservation et exercice de vos droits (RGPD).",
};

export default function MobileCarWashConfidentialitePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-white">
        Politique de confidentialité
      </h1>
      <p className="mt-3 text-sm text-zinc-500">
        Dernière mise à jour : avril 2026. Pour toute question sur vos données,
        utilisez les coordonnées ci-dessous.
      </p>
      <div className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-400">
        <section>
          <h2 className="text-lg font-semibold text-white">
            1. Responsable du traitement
          </h2>
          <p className="mt-3">
            Mobile CarWash — 31 rue Chevalier Paul, 83000 Toulon, France.{" "}
            <a href="tel:+33664896063" className="text-[#6b8cc4]">
              06 64 89 60 63
            </a>
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">
            2. Données collectées
          </h2>
          <p className="mt-3">
            Via le formulaire de réservation ou de contact : nom, téléphone,
            adresse e-mail le cas échéant, adresse d’intervention, informations
            relatives à la prestation demandée, et tout message libre que vous
            saisissez.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">3. Finalités</h2>
          <p className="mt-3">
            Gestion des demandes de réservation et de devis, organisation des
            interventions, relation client, et obligations légales le cas
            échéant.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">4. Base légale</h2>
          <p className="mt-3">
            Exécution de mesures précontractuelles et du contrat ; intérêt
            légitime pour répondre aux demandes ; consentement lorsque requis
            (ex. prospection).
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">5. Durée de conservation</h2>
          <p className="mt-3">
            Les données sont conservées le temps nécessaire au traitement de la
            demande et à la relation commerciale, puis archivées selon les
            durées légales applicables.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">6. Destinataires</h2>
          <p className="mt-3">
            Les données sont destinées aux personnes habilitées au sein de
            Mobile CarWash et, le cas échéant, à des sous-traitants techniques
            (hébergement, messagerie) dans le respect du RGPD.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">7. Vos droits</h2>
          <p className="mt-3">
            Vous disposez d’un droit d’accès, de rectification, d’effacement, de
            limitation, d’opposition et de portabilité dans les conditions
            prévues par le RGPD. Vous pouvez introduire une réclamation auprès
            de la CNIL (
            <a
              href="https://www.cnil.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6b8cc4]"
            >
              cnil.fr
            </a>
            ).
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">8. Cookies</h2>
          <p className="mt-3">
            Le site peut utiliser des cookies ou traceurs nécessaires au
            fonctionnement et à la mesure d’audience. Vous pouvez paramétrer
            votre navigateur pour les refuser ou les limiter.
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
