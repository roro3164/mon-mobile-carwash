import type { McwServiceSlug } from "@/lib/mobile-carwash/services";
import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

/** Visuels locaux `public/mobile-carwash/villes/` (ordre = `MCW_CITIES`). */
const VILLES = {
  toulon: "/mobile-carwash/villes/Toulon.png",
  sixFours: "/mobile-carwash/villes/six-four.png",
  saintTropez: "/mobile-carwash/villes/stTrop.png",
  sanary: "/mobile-carwash/villes/sanaury.png",
  bandol: "/mobile-carwash/villes/bandol.png",
  /** Fichier : `la ciotat.png` (espace encodé pour l’URL) */
  laCiotat: "/mobile-carwash/villes/la%20ciotat.png",
  /** Fichier : `Ollioule.png` */
  ollioules: "/mobile-carwash/villes/Ollioule.png",
} as const;

/** Une vignette par ville (ordre = `MCW_CITIES`) */
export const MCW_ZONE_CARD_IMAGES: { src: string; alt: string }[] = [
  { src: VILLES.toulon, alt: "Toulon — littoral et agglomération" },
  { src: VILLES.sixFours, alt: "Six-Fours-les-Plages — bord de mer" },
  { src: VILLES.saintTropez, alt: "Saint-Tropez — Golfe de Saint-Tropez" },
  { src: VILLES.sanary, alt: "Sanary-sur-Mer — port et littoral" },
  { src: VILLES.bandol, alt: "Bandol — littoral Var" },
  { src: VILLES.laCiotat, alt: "La Ciotat — littoral Var" },
  { src: VILLES.ollioules, alt: "Ollioules — littoral Var" },
];

/** Visuel page « zone + prestation » — image alignée au type de prestation. */
export function getZoneServiceDetailHero(
  serviceSlug: McwServiceSlug,
): { src: string; alt: string } {
  switch (serviceSlug) {
    case "nettoyage-vehicule-domicile":
      return MCW_IMAGES.prestations.domicile;
    case "nettoyage-canapes":
      return MCW_IMAGES.prestations.canape;
    case "nettoyage-optiques-vehicule":
      return MCW_IMAGES.prestations.optiques;
    default:
      return MCW_IMAGES.prestations.domicile;
  }
}
