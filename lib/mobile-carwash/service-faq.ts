import type { McwCity } from "@/lib/mobile-carwash/cities";
import type { McwServiceSlug } from "@/lib/mobile-carwash/services";

export type McwServiceFaqItem = { q: string; a: string };

/** FAQ pages hub `/services/[slug]` */
export function getServiceHubFaq(slug: McwServiceSlug): McwServiceFaqItem[] {
  switch (slug) {
    case "nettoyage-vehicule-domicile":
      return [
        {
          q: "Qu’est-ce qui est inclus dans un nettoyage véhicule à domicile ?",
          a: "Selon la formule : aspiration, surfaces, vitres intérieures, traitement des sièges et tissus ou cuir, moquettes, finition des plastiques. Nous précisons toujours le périmètre et le tarif avant l’intervention si le véhicule sort du standard.",
        },
        {
          q: "Intervenez-vous sur tout le Var ?",
          a: "Oui, nous couvrons notamment Toulon, Six-Fours-les-Plages, Saint-Tropez, Sanary-sur-Mer, Bandol, La Ciotat et Ollioules, avec déplacement à domicile ou sur site pro. Pour les secteurs en limite ou les demandes côté 06, nous confirmons la faisabilité à l’appel ou par formulaire.",
        },
        {
          q: "Combien de temps dure une prestation ?",
          a: "Ça dépend du niveau de salissure et du type de véhicule (citadine, SUV, utilitaire). Nous donnons une durée indicative quand nous validons le créneau, pour que vous puissiez vous organiser.",
        },
        {
          q: "Comment se passe la réservation ?",
          a: "Vous pouvez réserver en ligne (prestation, zone, créneau souhaité) ou par téléphone. Nous vous confirmons le créneau et le tarif définitif si besoin — notamment pour les véhicules très encrassés ou atypiques.",
        },
      ];
    case "nettoyage-canapes":
      return [
        {
          q: "Quels types de canapés et textiles pouvez-vous traiter ?",
          a: "La plupart des tissus, microfibres et textiles d’ameublement courants — nous adaptons la méthode (injection-extraction, shampooinage) à l’étoffe et à l’état. En cas de doute, un échange ou des photos suffisent souvent pour cadrer l’intervention.",
        },
        {
          q: "Peut-on combiner canapé et lavage véhicule le même jour ?",
          a: "Oui, c’est une demande fréquente : même adresse, même fenêtre horaire quand c’est possible. Vous gagnez un déplacement et nous optimisons la journée.",
        },
        {
          q: "Comment obtenir un tarif précis ?",
          a: "Nous définissons le périmètre (nombre de places, zones à traiter, taches localisées) et vous transmettons un tarif clair avant d’intervenir, ou un devis si la prestation est atypique.",
        },
        {
          q: "Intervenez-vous à domicile partout dans le Var ?",
          a: "Nous intervenons dans les principales communes du littoral et de l’agglomération toulonnaise. Choisissez votre ville sur cette page pour la page locale et la prise de contact.",
        },
      ];
    case "nettoyage-optiques-vehicule":
      return [
        {
          q: "Pourquoi rénover les phares ternis ou jaunis ?",
          a: "La visibilité de nuit et par temps diffus s’améliore, et le véhicule paraît mieux entretenu. Sur certaines configurations, cela peut aussi être utile avant un contrôle technique — nous restons transparents sur ce que nous pouvons garantir.",
        },
        {
          q: "Quelle différence entre lustrage léger et rénovation plus poussée ?",
          a: "Le lustrage léger convient aux micro-rayures et au voile superficiel ; la rénovation plus poussée cible le jaunissement marqué et les défauts plus encrés. Nous regardons l’état ensemble avant de lancer l’intervention.",
        },
        {
          q: "Faites-vous les optiques sur place ?",
          a: "Oui, en extérieur ou sur votre parking, selon les conditions d’accès et la météo. L’intervention peut être liée à un nettoyage habitacle ou réalisée seule.",
        },
        {
          q: "Sur quelles communes intervenez-vous pour les optiques ?",
          a: "Nous couvrons le Var sur la base des secteurs affichés sur nos pages locales. Choisissez votre commune pour une page dédiée à votre ville.",
        },
      ];
  }
}

/** FAQ pages locales `/services/[slug]/[ville]` */
export function getServiceCityFaq(
  slug: McwServiceSlug,
  city: McwCity,
): McwServiceFaqItem[] {
  const v = city.name;
  const dept = city.dept;

  switch (slug) {
    case "nettoyage-vehicule-domicile":
      return [
        {
          q: `Intervenez-vous à domicile à ${v} ?`,
          a: `Oui : nous nous déplaçons à l’adresse indiquée sur ${v} et alentours dans le ${dept} (sous réserve de faisabilité d’accès). Le tarif et le créneau sont validés avec vous avant le passage.`,
        },
        {
          q: "Le tarif est-il le même qu’en station ?",
          a: "Vous payez la prestation et le déplacement au forfait selon votre zone — sans perdre de temps en file d’attente. Nous vous donnons une fourchette ou un montant fermé avant intervention lorsque c’est possible.",
        },
        {
          q: "Puis-je regrouper plusieurs prestations sur le même lieu ?",
          a: `À ${v} comme ailleurs, nous pouvons enchaîner nettoyage habitacle, optiques ou canapé sur le même déplacement — idéal pour le temps et la logistique.`,
        },
        {
          q: "Comment vous contacter pour un créneau urgent ?",
          a: `Par téléphone au 06 64 89 60 63 ou via le formulaire de réservation en indiquant ${v} et le type de véhicule. Nous revenons vers vous avec une proposition réaliste sur les disponibilités.`,
        },
      ];
    case "nettoyage-canapes":
      return [
        {
          q: `Proposez-vous le nettoyage de canapés à ${v} ?`,
          a: `Oui : intervention à domicile sur ${v} et secteur autour, avec le même process que sur le reste du Var — échange préalable pour dimensionner la prestation.`,
        },
        {
          q: "Faut-il préparer la pièce avant votre passage ?",
          a: "Un accès dégagé autour du canapé et une prise électrique à proximité aident à gagner du temps. Nous précisons tout lors de la prise de contact.",
        },
        {
          q: "Peut-on cumuler avec un nettoyage auto le même jour ?",
          a: `C’est possible sur ${v} : indiquez-le à la réservation pour qu’on planifie la journée et le matériel en conséquence.`,
        },
        {
          q: "Quel délai pour obtenir un créneau ?",
          a: "Selon la saison et la charge, de quelques jours à une ou deux semaines. Les urgences se traitent au cas par cas par téléphone.",
        },
      ];
    case "nettoyage-optiques-vehicule":
      return [
        {
          q: `Rénovation de phares à ${v} — comment ça marche ?`,
          a: `Nous intervenons sur place à ${v} (parking, extérieur) : diagnostic visuel, proposition du niveau de traitement, puis intervention avec contrôle du résultat.`,
        },
        {
          q: "Combien de temps gardent l’effet les phares après rénovation ?",
          a: "Cela dépend de l’exposition UV et du lavage. Nous pouvons recommander une protection ou un entretien léger pour prolonger le rendu.",
        },
        {
          q: "Est-ce compatible avec un passage au contrôle technique ?",
          a: "Une meilleure transmission lumineuse est souvent un plus pour la visibilité ; en cas de doute sur la réglementation, nous restons prudents sur les formulations et vous orientons au besoin.",
        },
        {
          q: "Intervenez-vous aussi pour les pros sur zone ?",
          a: `Oui — flottes, concessions ou artisans sur ${v} : prévoir un accès véhicule et un créneau adapté ; nous structurons un devis si le volume le justifie.`,
        },
      ];
  }
}
