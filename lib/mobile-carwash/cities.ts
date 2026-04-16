/** Villes couvertes — Var & alentours (Mobile CarWash). */
export type McwCity = {
  slug: string;
  name: string;
  dept: "83" | "06";
  intro: string;
  /** Code postal indicatif pour préremplir la réservation (?ville=slug). */
  suggestedPostalCode?: string;
};

export const MCW_CITIES: McwCity[] = [
  {
    slug: "toulon",
    name: "Toulon",
    dept: "83",
    suggestedPostalCode: "83000",
    intro:
      "Interventions à Toulon et agglomération : lavage intérieur et prestations à domicile sur rendez-vous.",
  },
  {
    slug: "six-fours-les-plages",
    name: "Six-Fours-les-Plages",
    dept: "83",
    suggestedPostalCode: "83140",
    intro:
      "Nettoyage de véhicules à Six-Fours : nous nous déplaçons chez vous pour l’habitacle, les optiques ou un complément canapé.",
  },
  {
    slug: "saint-tropez",
    name: "Saint-Tropez",
    dept: "83",
    suggestedPostalCode: "83990",
    intro:
      "Service premium à Saint-Tropez : intérieur véhicule, délais selon saison — contactez-nous pour un créneau.",
  },
  {
    slug: "sanary-sur-mer",
    name: "Sanary-sur-Mer",
    dept: "83",
    suggestedPostalCode: "83110",
    intro:
      "Lavage auto à domicile à Sanary-sur-Mer : gain de temps pour particuliers et professionnels du littoral.",
  },
  {
    slug: "bandol",
    name: "Bandol",
    dept: "83",
    suggestedPostalCode: "83150",
    intro:
      "Intervention à Bandol : packs intérieur, options optiques et canapé sur le même lieu.",
  },
  {
    slug: "la-ciotat",
    name: "La Ciotat",
    dept: "83",
    suggestedPostalCode: "13600",
    intro:
      "Mobile CarWash à La Ciotat : tout le Var est couvert — devis selon distance pour les secteurs éloignés.",
  },
  {
    slug: "ollioules",
    name: "Ollioules",
    dept: "83",
    suggestedPostalCode: "83190",
    intro:
      "Nettoyage intérieur à Ollioules : flottes pro et particuliers, créneaux flexibles.",
  },
];

export function getCityBySlug(slug: string): McwCity | undefined {
  return MCW_CITIES.find((c) => c.slug === slug);
}
