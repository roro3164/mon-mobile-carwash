/** Contenu éditorial page d’accueil Mobile CarWash */

import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

export const hero = {
  badge: "Var & Alpes-Maritimes · À domicile",
  title: "Votre véhicule impeccable, sans bouger de chez vous.",
  /** Une seule ligne d’accroche — le détail est dans « À propos » plus bas. */
  lead:
    "Intérieur, optiques, canapés : on vient chez vous. Particuliers & pros — Toulon, tout le 83, 06 sur demande.",
};

/** Ligne 1 du bandeau confiance : chiffres clés */
export const trustStripKpis = [
  { value: "100%", label: "Clients satisfaits" },
  { value: "3152+", label: "Prestations réalisées" },
  { value: "5★", label: "Note moyenne" },
  { value: "24H", label: "Délai d’intervention" },
] as const;

export const storySection = {
  id: "a-propos" as const,
  title: "Une équipe locale, une offre claire",
  paragraphs: [
    "Mobile CarWash, c’est une équipe basée à Toulon qui intervient à domicile dans tout le Var : lavage automobile, nettoyage intérieur, optiques, textiles… Vous choisissez un créneau, nous arrivons avec le matériel adapté — sans file d’attente à la station.",
    "Particuliers ou professionnels : véhicule du quotidien, préparation avant vente, flotte utilitaire ou véhicule de démonstration — nous adaptons la prestation à votre usage et au temps disponible.",
    "Nous concentrons notre savoir-faire sur l’habitacle, les phares ternis et les prestations annoncées sur le site (dont canapés et textiles). Objectif : un résultat net, propre, avec des produits choisis selon chaque matériau.",
  ],
};

export type PrestationCard = {
  /** Slug aligné sur `MCW_SERVICES` — fiche `/mobile-carwash/services/[slug]`. */
  serviceSlug:
    | "nettoyage-vehicule-domicile"
    | "nettoyage-canapes"
    | "nettoyage-optiques-vehicule";
  title: string;
  body: string;
  gradient: string;
  image: { src: string; alt: string };
};

/** Sous-titre section « Nos prestations » (page d’accueil). */
export const prestationsIntro =
  "Lavage auto à domicile dans le Var : intérieur, optiques, canapés. Chaque prestation est expliquée avant intervention — vous savez ce qui est inclus et le budget prévu.";

/** Ligne au-dessus du bandeau photos (showcase). */
export const showcaseEyebrow = "Lavage automobile · intérieur & finitions";

/** Intro section « Pourquoi nous faire confiance ». */
export const whyUsSectionIntro =
  "Prix clairs, créneaux respectés et soin des matériaux : voici ce que nous appliquons sur chaque lavage et nettoyage à domicile dans le Var et les Alpes-Maritimes sur demande.";

export const prestationCards: PrestationCard[] = [
  {
    serviceSlug: "nettoyage-vehicule-domicile",
    title: "Nettoyage véhicule à domicile",
    body: "Aspiration, plastiques, vitres, shampoing sièges (tissu ou cuir), moquettes et coffre — le tout chez vous, sans aller à la station. Produits adaptés au cuir, au tissu et aux plastiques ; si le véhicule est très encrassé ou atypique, nous vous indiquons le supplément ou le pack adapté avant de commencer.",
    gradient: "from-[#466ea9]/20 to-transparent",
    image: MCW_IMAGES.prestations.domicile,
  },
  {
    serviceSlug: "nettoyage-canapes",
    title: "Nettoyage canapés",
    body: "Injection-extraction ou shampooinage de vos canapés, fauteuils et textiles d’ameublement — chez vous, sans déplacer le mobilier lourd. Produits adaptés au tissu, au velours, au microfibre ou au cuir ; zones les plus sollicitées, coussins et accoudoirs selon la formule. Si le textile est très taché, décoloré ou si la pièce est volumineuse, nous précisons le périmètre et le tarif avant de commencer — souvent le même jour qu’un lavage auto sur la même adresse dans le Var.",
    gradient: "from-[#466ea9]/15 to-[#85c28b]/12",
    image: MCW_IMAGES.prestations.canape,
  },
  {
    serviceSlug: "nettoyage-optiques-vehicule",
    title: "Rénovation optiques & phares",
    body: "Phares jaunis ou ternis : meilleure visibilité la nuit et aspect soigné pour la revente ou l’usage quotidien. Intervention sur place dans le cadre de votre réservation — résultat visible avant / après sur la fiche service.",
    gradient: "from-[#85c28b]/20 to-transparent",
    image: MCW_IMAGES.prestations.optiques,
  },
];

export const whyUsItems: { title: string; text: string }[] = [
  {
    title: "Gain de temps",
    text: "Vous restez chez vous ou au bureau : pas de déplacement dans une station, pas d’attente. Nous planifions un créneau et tenons compte de vos contraintes (accès parking, badge, horaires).",
  },
  {
    title: "Transparence",
    text: "Formules avec détail des étapes, durées indicatives et tarifs « à partir de ». Si le véhicule est très encrassé ou surdimensionné, nous vous le disons avant d’intervenir — devis ou ajustement.",
  },
  {
    title: "Matériaux respectés",
    text: "Cuir, alcantara, tissu, plastiques : nous adaptons les produits et les gestes pour éviter traces, brillants indésirables ou sur-mouillage.",
  },
  {
    title: "Image pro",
    text: "Véhicules de démonstration, flottes ou de courtoisie : un habitacle soigné rassure les acheteurs comme vos équipes. Passages réguliers possibles sur devis.",
  },
  {
    title: "Résultat visible",
    text: "Sur sièges, moquettes ou optiques, nous pouvons vous montrer le avant / après lorsque c’est pertinent — vous voyez le travail réalisé.",
  },
  {
    title: "Écoute et réactivité",
    text: "Une question sur une tache tenace, un créneau urgent, une zone en limite : appelez-nous ou passez par le formulaire — nous revenons vers vous avec une réponse honnête.",
  },
];

export const b2bSection = {
  title: "Concessions, flottes & entreprises",
  intro:
    "Nous travaillons déjà avec des professionnels du secteur auto et des entreprises qui veulent des véhicules présentables sans gérer le nettoyage en interne.",
  bullets: [
    "Véhicules de démonstration et d’occasion : mise en avant avant photo ou visite client.",
    "Flottes utilitaires ou véhicules de service : forfaits selon volume et fréquence.",
    "Intervention sur site (parking concession, zone d’activité) avec créneaux adaptés.",
    "Facturation et devis : nous structurons les demandes pour les services achats ou les responsables de parc.",
  ],
  cta: "Demander un devis pro",
};

export const howItWorks = {
  title: "Comment ça marche ?",
  steps: [
    {
      step: "1",
      title: "Vous choisissez",
      text: "Prestation, type de véhicule, options (optiques, canapé…), créneau souhaité — en ligne ou par téléphone.",
    },
    {
      step: "2",
      title: "Vous validez",
      text: "Nous vous confirmons le créneau et le tarif définitif si besoin (véhicule atypique, zone en limite).",
    },
    {
      step: "3",
      title: "On intervient",
      text: "Sur place, avec le matériel adapté. Vous récupérez un véhicule prêt à rouler ou à présenter.",
    },
  ],
};

export type PackCopy = {
  name: string;
  price: string;
  popular?: boolean;
  duration: string;
  items: string[];
  notIncluded?: string;
};

export const packs: PackCopy[] = [
  {
    name: "Intérieur essentiel",
    price: "à partir de 89 €",
    duration: "Environ 1 h 15 à 1 h 45 selon véhicule",
    items: [
      "Aspiration habitacle & coffre (sièges, sols, coffre)",
      "Dépoussiérage plastiques & surfaces",
      "Vitres intérieures sans traces",
      "Seuils de porte et finitions",
    ],
    notIncluded:
      "Shampoing sièges profond ou cuir très encrassé : passage en pack supérieur ou supplément.",
  },
  {
    name: "Intérieur complet",
    price: "à partir de 129 €",
    popular: true,
    duration: "Environ 2 h 30 à 3 h selon véhicule",
    items: [
      "Tout le pack Essentiel",
      "Shampoing sièges, tapis et moquettes (selon matériau)",
      "Soins cuir & alcantara",
      "Brillance des plastiques et parfum d’ambiance",
    ],
    notIncluded:
      "Cas très encrassés (poils d’animaux, odeurs tenaces) : devis après inspection sur place.",
  },
  {
    name: "Sur mesure / pro",
    price: "Devis",
    duration: "Selon volume et planning",
    items: [
      "Concessions & véhicules de démo",
      "Flottes et utilitaires",
      "Multi véhicules sur un même site",
      "Passages réguliers (mensuel / trimestriel)",
    ],
  },
];

export const beforeAfterIntro =
  "Faites glisser le curseur pour comparer : avant et après nos passages (intérieur, coffre, optiques).";

export type McwReviewItem = {
  quote: string;
  /** Prénom + initiale ou prénom seul */
  name: string;
  /** Ligne sous le nom : lieu, type de client, source avis… */
  context: string;
  /** Portrait JPG/WEBP dans `public/mobile-carwash/avatars/` */
  imageSrc: string;
  /** Alt accessibilité */
  imageAlt: string;
};

export const avisSection = {
  intro:
    "Retours clients et objectif qualité sur chaque passage — n’hésitez pas à laisser un avis Google après votre prestation dans le Var.",
  reviews: [
    {
      quote:
        "Intervention à domicile nickel pour mon SUV : sièges et tapis comme neufs, odeur partie. Je referai appel avant de vendre la voiture.",
      name: "Sophie M.",
      context: "Particulière · Bandol",
      imageSrc: "/mobile-carwash/avatars/review-1.jpg",
      imageAlt: "Portrait de Sophie M., cliente à Bandol",
    },
    {
      quote:
        "Pro pour notre petite flotte utilitaire : créneaux le samedi matin, pas de perte de temps pour les équipes. Tarif annoncé clairement.",
      name: "Julien R.",
      context: "TPE · flotte utilitaires · Toulon",
      imageSrc: "/mobile-carwash/avatars/review-2.jpg",
      imageAlt: "Portrait de Julien R., professionnel à Toulon",
    },
    {
      quote:
        "Contact réactif, devis cohérent, optiques refaites en plus : la voiture est beaucoup plus agréable la nuit. Je recommande.",
      name: "Marina L.",
      context: "Particulière · Sanary-sur-Mer",
      imageSrc: "/mobile-carwash/avatars/review-3.jpg",
      imageAlt: "Portrait de Marina L., cliente à Sanary-sur-Mer",
    },
    {
      quote:
        "Rendez-vous respecté, matériel pro et explications claires sur ce qui était inclus dans la formule. L’intérieur respire mieux, surtout avec des enfants dans la voiture.",
      name: "Thomas V.",
      context: "Particulier · Six-Fours-les-Plages",
      imageSrc: "/mobile-carwash/avatars/review-4.jpg",
      imageAlt: "Portrait de Thomas V., client à Six-Fours-les-Plages",
    },
  ] satisfies McwReviewItem[],
};

/** Sous-titre section blog (aperçu page d’accueil). */
export const blogSectionIntro =
  "Astuces entretien, habitacle et actualités autour du lavage auto à domicile dans le Var.";

export const contactCta = {
  title: "Un créneau, une question, un devis ?",
  text: "Appelez-nous aux horaires d’ouverture ou envoyez une demande via le formulaire : nous vous répondons rapidement pour confirmer le lieu, la formule et le tarif définitif.",
};

export const footerTagline =
  "Mobile CarWash — nettoyage automobile à domicile dans le Var, interventions sur les Alpes-Maritimes selon demande. Produits adaptés, créneaux sur réservation.";
