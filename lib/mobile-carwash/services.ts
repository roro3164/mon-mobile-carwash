import { MCW_CITIES, type McwCity } from "@/lib/mobile-carwash/cities";
import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

/** Texte principal pages ville « nettoyage véhicule » (3 paragraphes — image + texte). */
function mcwVehiculeCityIntroParagraphs(city: McwCity): string[] {
  return [
    `${city.intro} Nous intervenons chez vous ou sur votre lieu de travail : aspiration pro, produits adaptés au tissu, au cuir et à l’Alcantara — planches de bord, sièges et coffre selon la formule, sans attendre en station.`,
    `Nous adaptons aspiration, shampoing sièges ou soin cuir au véhicule et au niveau de salissure ; vitres intérieures, plastiques, moquettes et points de contact (volant, poignées) sur la même intervention.`,
    `Si le cas sort de l’ordinaire (fort encrassement, accès délicat à ${city.name}, durée au-delà du forfait), le tarif est validé avec vous avant de commencer — durée indicative et facturation transparentes.`,
  ];
}

/** Prestation réservation : aligné sur `MainService` du wizard (sans « autre »). */
export type McwReservationServiceKey = "vehicule" | "canape" | "optiques";

export const MCW_SERVICE_SLUGS = [
  "nettoyage-vehicule-domicile",
  "nettoyage-canapes",
  "nettoyage-optiques-vehicule",
] as const;

export type McwServiceSlug = (typeof MCW_SERVICE_SLUGS)[number];

export type McwServiceDefinition = {
  slug: McwServiceSlug;
  /** Activité principale (véhicule à domicile) ou secondaire (canapés, optiques). */
  activity: "main" | "secondary";
  reservationKey: McwReservationServiceKey;
  /** Libellé court pour cartes / liens. */
  shortLabel: string;
  /** Titre héros page hub (sans ville). */
  hubTitle: string;
  /** Sous-titre / accroche page hub — court. */
  hubLead: string;
  /** Corps page hub (avant la section « Zone d’intervention »). */
  hubParagraphs: string[];
  /** Texte SEO additionnel (hub) — mots-clés naturels, Var, délais, cibles. */
  hubSeoParagraphs: string[];
  title: (cityName: string) => string;
  metaDescription: (city: McwCity) => string;
  metaDescriptionHub: string;
  paragraphs: (city: McwCity) => string[];
  /** Blocs SEO additionnels page locale (après les paragraphes principaux). */
  citySeoParagraphs: (city: McwCity) => string[];
  /** Image illustrative page hub (bloc image + texte). */
  hubBodyImage: { src: string; alt: string };
  /** Titre de la liste « détail prestation » (style page artisan). */
  hubIncludesTitle: string;
  /** Points détaillant le périmètre de la prestation (page hub). */
  hubIncludes: string[];
};

export const MCW_SERVICES: McwServiceDefinition[] = [
  {
    slug: "nettoyage-vehicule-domicile",
    activity: "main",
    reservationKey: "vehicule",
    shortLabel: "Véhicule à domicile",
    hubTitle: "Nettoyage véhicule à domicile",
    hubLead:
      "Nettoyage intérieur professionnel sans vous déplacer : aspiration, plastiques, sièges, moquettes — rendez-vous sur place dans le Var.",
    hubParagraphs: [
      "L’habitacle est notre cœur de métier : nous intervenons chez vous ou sur votre lieu de travail avec aspiration pro, produits adaptés au tissu, au cuir et à l’Alcantara — planches de bord, sièges et coffre selon la formule, sans file d’attente en station.",
      "Nous adaptons aspiration, shampoing sièges ou soin cuir au véhicule et au niveau de salissure ; vitres intérieures, plastiques, moquettes et surfaces de contact (volant, poignées) sur la même intervention.",
      "Si le cas sort de l’ordinaire (fort encrassement, véhicule atypique, accès délicat, durée au-delà du forfait), le tarif est validé avec vous avant de commencer — durée indicative et facturation transparentes.",
    ],
    hubSeoParagraphs: [
      "Particuliers, résidences sur le littoral, pros et flottes : lavage auto à domicile pour un habitacle sain ou une présentation soignée, sans station.",
      "Toulon, Six-Fours, Saint-Tropez, Sanary, Bandol, La Ciotat, Ollioules et alentours : les principales communes ont une page dédiée — vous choisissez la prestation, la ville et un créneau.",
      "Plus qu’un coup d’aspirateur : produits adaptés aux matériaux, temps si shampoing siège, finition sans excès d’odeurs. Optiques et canapés le même jour sur la même adresse si vous regroupez.",
    ],
    metaDescriptionHub:
      "Nettoyage intérieur voiture à domicile dans le Var : aspiration, sièges tissu et cuir, plastiques, vitres, moquettes. Toulon, littoral, mobilier professionnel. Devis si besoin — 06 64 89 60 63.",
    title: (cityName) => `Nettoyage véhicule à domicile à ${cityName}`,
    metaDescription: (city) =>
      `Nettoyage intérieur voiture à domicile ${city.name} (${city.dept}) : aspiration sièges, shampoing tissu, cuir, plastiques, habitacle. Rendez-vous. 06 64 89 60 63.`,
    paragraphs: mcwVehiculeCityIntroParagraphs,
    citySeoParagraphs: (city) => [
      `Habitacle, lavage à domicile : intervention autour de ${city.name} (${city.dept}) — créneau et durée cadrés selon le véhicule (coffre, utilitaire).`,
      `En haute saison sur le littoral, anticipez ; très fort encrassement ou véhicule atypique : échange puis tarif ferme avant démarrage.`,
      `Formule claire à ${city.name} ; optiques ou textile maison le même jour sur un seul passage si besoin.`,
    ],
    hubBodyImage: MCW_IMAGES.prestations.domicile,
    hubIncludesTitle: "Ce que nous pouvons traiter sur votre véhicule",
    hubIncludes: [
      "Aspiration moquettes, joints de sièges, coffre et recoins difficiles d’accès",
      "Dépoussiérage et nettoyage plastiques : console, tableaux de bord, contre-portes",
      "Vitres intérieures, rétroviseurs, encadrements pour une vision claire sans traces",
      "Shampoing sièges et tapis en tissu ; dégraissage ou soin cuir selon état et type de cuir",
      "Surfaces dites « contact » : volant, levier, poignées — préparations adaptées",
      "Pas de sur-parfumage : intérieur sain, respect des personnes sensibles aux odeurs",
      "Créneau chez vous, au bureau ou sur parking équipé — Var, communes sur les pages prestations",
    ],
  },
  {
    slug: "nettoyage-canapes",
    activity: "secondary",
    reservationKey: "canape",
    shortLabel: "Canapés & textiles",
    hubTitle: "Nettoyage canapés",
    hubLead:
      "Textiles d’ameublement traités à domicile : injection-extraction, shampooinage et détachage — canapés, fauteuils, coussins selon la fibre et l’état, sans transporter vos meubles.",
    hubParagraphs: [
      "Comme pour le véhicule, nous intervenons chez vous : canapés droits ou d’angle, fauteuils, banquettes — aspiration ciblée, produits adaptés au tissu, au velours, au microfibre ou au cuir, selon ce que supporte la matière.",
      "Nous adaptons injection-extraction, shampooinage ou reprise des taches localisées à l’usage du meuble et au niveau d’encrassement ; dossiers, assises, coussins amovibles et zones d’appui (accoudoirs, têtières) dans le cadre annoncé.",
      "Si la situation sort de l’ordinaire (tissu fragile, forte humidité à éviter, pièce très grande ou combinaison avec plusieurs meubles), le périmètre et le tarif sont validés avec vous avant de commencer — durée indicative et devis transparents, comme sur une prestation auto.",
    ],
    hubSeoParagraphs: [
      "Souvent le même jour que le lavage auto sur la même adresse : locations saisonnières, résidences, bureaux d’accueil ou particuliers — un intérieur textile propre complète un habitacle de véhicule soigné en un seul passage.",
      "Toulon, littoral et communes du Var : une page par ville pour les prestations véhicule ; le nettoyage canapés suit la même logique de créneau et de clarté sur ce qui est inclus.",
      "Pas de sur-mouillage inutile : séchage, aération et conseils d’entretien pour prolonger le résultat — particulièrement utile en bord de mer (sel, humidité).",
    ],
    metaDescriptionHub:
      "Nettoyage canapés et textiles à domicile dans le Var — injection-extraction, shampooinage. Souvent le même jour que le lavage auto. 06 64 89 60 63.",
    title: (cityName) => `Nettoyage de canapés à ${cityName}`,
    metaDescription: (city) =>
      `Nettoyage de canapés et textile à ${city.name} (${city.dept}) — intervention à domicile, produits adaptés. Complément du lavage auto. 06 64 89 60 63.`,
    paragraphs: (city) => [
      `${city.intro} L’une de nos activités secondaires : le nettoyage de canapés et textiles d’ameublement — pratique pour regrouper avec une prestation véhicule sur le même lieu à ${city.name}.`,
      "Injection-extraction ou shampooinage selon l’étoffe et l’état du textile ; nous précisons le périmètre et le tarif après échange (photos ou visite courte si besoin).",
      "Notre offre principale reste le nettoyage de véhicule à domicile ; les canapés et la rénovation d’optiques (phares) complètent souvent une même réservation.",
    ],
    citySeoParagraphs: (city) => [
      `${city.name} : même exigence qu’ailleurs sur le littoral ; combiné lavage auto = un seul déplacement.`,
      `À ${city.name}, la page locale résume la zone couverte ; un échange ou un devis suffit si votre situation est particulière.`,
    ],
    hubBodyImage: MCW_IMAGES.prestations.canape,
    hubIncludesTitle: "Ce que couvre le nettoyage de vos textiles d’ameublement",
    hubIncludes: [
      "Diagnostic visuel : type de fibre, zones les plus sollicitées, taches localisées",
      "Injection-extraction ou shampooinage adaptés à l’étoffe et à l’usage",
      "Sièges dossiers, assises, coussins et accoudoirs selon devis cadre",
      "Séchage et aération : conseils pour prolonger le résultat après passage",
      "Photos ou devis complémentaire si la pièce est vaste ou très encrassée",
      "Combinaison possible le même jour qu’un lavage véhicule sur la même adresse",
    ],
  },
  {
    slug: "nettoyage-optiques-vehicule",
    activity: "secondary",
    reservationKey: "optiques",
    shortLabel: "Optiques & phares",
    hubTitle: "Nettoyage optique véhicule",
    hubLead: "Phares et optiques avant / arrière sur place.",
    hubParagraphs: [
      "Remise en état des optiques ternies ou jaunies : lustrage ou rénovation plus poussée selon l’état, pour la visibilité et le rendu.",
      "Intervention possible dans la foulée d’un lavage habitacle ou en séance dédiée — à valider ensemble.",
    ],
    hubSeoParagraphs: [
      "Soleil et sel sur le littoral : phares ternis — rénovation sur place, sans changer le bloc à chaque fois si l’état s’y prête.",
      "Particuliers, flottes pro ; groupes sur devis. Une page par commune dans le Var pour voir si nous intervenons chez vous.",
    ],
    metaDescriptionHub:
      "Rénovation phares et optiques à domicile dans le Var : lustrage, jaunissement, visibilité. Intervention sur place — 06 64 89 60 63.",
    title: (cityName) => `Nettoyage optiques véhicule à ${cityName}`,
    metaDescription: (city) =>
      `Nettoyage et rénovation d’optiques (phares) à ${city.name}. Éclat, sécurité, passage au contrôle technique. Service à domicile dans le ${city.dept}. 06 64 89 60 63.`,
    paragraphs: (city) => [
      `${city.intro} Autre activité secondaire : le nettoyage et la remise en état des optiques de véhicule — phares ternis, micro-rayures, jaunissement — pour une meilleure visibilité et un rendu soigné.`,
      `À ${city.name}, nous pouvons traiter les optiques sur place dans le cadre d’une prestation auto ou en complément ; le niveau d’intervention (lustrage léger ou rénovation plus poussée) est validé avec vous.`,
      "Notre cœur de métier reste le nettoyage intérieur et le lavage à domicile ; canapés et optiques sont des compléments souvent demandés par les mêmes clients.",
    ],
    citySeoParagraphs: (city) => [
      `${city.name} : stationnement ou extérieur, matériel adapté — pas de démontage inutile si la rénovation sur place suffit.`,
      `Page dédiée à ${city.name} : en bas de page, réservation et numéro de téléphone pour nous joindre rapidement.`,
    ],
    hubBodyImage: MCW_IMAGES.prestations.optiques,
    hubIncludesTitle: "Ce que nous pouvons faire sur vos optiques",
    hubIncludes: [
      "Diagnostic du ternissement, micro-rayures ou jaunissement des verres",
      "Lustrage léger pour le voile récent ou rénovation plus marquée si besoin",
      "Phares avant ; phares arrière ou antibrouillards sur demande selon accès",
      "Intervention sur place au parking ou à l’extérieur — sans démontage si possible",
      "Conseils pour entretenir le résultat (lavage, protection UV, exposition)",
      "Possibilité d’enchaîner après un nettoyage habitacle sur le même lieu",
    ],
  },
];

export function getServiceBySlug(
  slug: string,
): McwServiceDefinition | undefined {
  return MCW_SERVICES.find((s) => s.slug === slug);
}

/** Combinaisons prestation × ville (URL canonique : `/services/[service]/[ville]`). */
export function getAllServiceCityParams(): {
  serviceSlug: string;
  citySlug: string;
}[] {
  return MCW_CITIES.flatMap((city) =>
    MCW_SERVICE_SLUGS.map((serviceSlug) => ({
      serviceSlug,
      citySlug: city.slug,
    })),
  );
}
