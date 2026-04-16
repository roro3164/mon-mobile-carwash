/** Illustrations Unsplash — IDs vérifiés, format ixlib pour chargement fiable via next/image */

const u = (id: string, w = 1200, q = 85) =>
  `https://images.unsplash.com/${id}?ixlib=rb-4.1.0&auto=format&fit=crop&w=${w}&q=${q}`;

export const MCW_IMAGES = {
  hero: u("photo-1492144534655-ae79c964c9d7", 1920, 85),
    /** Héros pages secondaires (blog, FAQ, hub prestations…) */
  innerPages: {
    zonesIndex: {
      src: u("photo-1558618666-fcd25c85cd64", 2200, 82),
      alt: "Route et véhicules — interventions dans tout le Var",
    },
    blogIndex: {
      src: u("photo-1583121274602-3e2820c69888", 2200, 82),
      alt: "Entretien et esthétique automobile",
    },
    /** Page FAQ — `public/mobile-carwash/FAQ.png` */
    faq: {
      src: "/mobile-carwash/FAQ.png",
      alt: "Questions fréquentes — Mobile CarWash, lavage auto à domicile dans le Var",
    },
  },
  /** Bandeaux pleine largeur entre sections — visuels locaux accueil */
  sectionBanners: [
    {
      src: "/mobile-carwash/banniere1.png",
      alt: "Lavage automobile et entretien véhicule — Mobile CarWash",
    },
    {
      src: "/mobile-carwash/banniere2.png",
      alt: "Détail carrosserie et finition véhicule — Mobile CarWash",
    },
  ],
  /** Photo équipe — `public/mobile-carwash/teamCarwash.png` */
  storyTeam: {
    src: "/mobile-carwash/teamCarwash.png",
    alt: "Équipe Mobile CarWash",
  },
  /** Bande photos showcase (page d’accueil) — `public/mobile-carwash/lavageFinition/` */
  showcase: [
    {
      src: "/mobile-carwash/lavageFinition/detailing_1.png",
      alt: "Lavage et finition — détail carrosserie",
    },
    {
      src: "/mobile-carwash/lavageFinition/detailing_2.png",
      alt: "Lavage et finition — habitacle",
    },
    {
      src: "/mobile-carwash/lavageFinition/detailing_3.png",
      alt: "Lavage et finition — intérieur véhicule",
    },
    {
      src: "/mobile-carwash/lavageFinition/detailing_4.png",
      alt: "Lavage et finition — résultat soigné",
    },
  ],
  prestations: {
    interieur: {
      src: u("photo-1502877338535-766e1452684a", 900),
      alt: "Sièges et habitacle détaillés",
    },
    /** Vignettes page d’accueil & fiches — `public/mobile-carwash/services/` */
    domicile: {
      src: "/mobile-carwash/services/nettoyage auto.png",
      alt: "Nettoyage véhicule à domicile",
    },
    canape: {
      src: "/mobile-carwash/services/nettoyage canapé.png",
      alt: "Nettoyage canapés et textiles",
    },
    optiques: {
      src: "/mobile-carwash/services/phare.png",
      alt: "Rénovation optiques et phares",
    },
  },
} as const;
