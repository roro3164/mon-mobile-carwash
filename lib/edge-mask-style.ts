import type { CSSProperties } from "react";

/** Aligné sur le panneau admin « Masque sur les bords » + `ImageSection` */
export type EdgeMaskConfig = {
  enabled?: boolean;
  topPercent?: number;
  bottomPercent?: number;
};

/**
 * Style `mask-image` identique à la bannière Image (section une image) :
 * `linear-gradient(to bottom, transparent 0%, black top%, black (100-bottom)%, transparent 100%)`
 * — actif uniquement si `edgeMask.enabled === true` (comportement admin).
 */
export function getEdgeMaskStyle(
  edgeMask?: EdgeMaskConfig,
): CSSProperties | undefined {
  if (edgeMask?.enabled !== true) return undefined;

  const topPct = edgeMask?.topPercent ?? 15;
  const bottomPct = edgeMask?.bottomPercent ?? 15;
  const maskGradient = `linear-gradient(to bottom, transparent 0%, black ${topPct}%, black ${100 - bottomPct}%, transparent 100%)`;

  return {
    WebkitMaskImage: maskGradient,
    maskImage: maskGradient,
    ...maskProps(),
  };
}

/** Complète `maskProps` pour les bannières full-bleed (même box que l’image, pas de décalage). */
function bannerMaskExtraProps(): Pick<
  CSSProperties,
  "WebkitMaskOrigin" | "maskOrigin" | "WebkitMaskClip" | "maskClip"
> {
  return {
    WebkitMaskOrigin: "border-box",
    maskOrigin: "border-box",
    WebkitMaskClip: "border-box",
    maskClip: "border-box",
  };
}

/**
 * Masque bannière accueil (Mobile CarWash, etc.) : **même formule que** `getEdgeMaskStyle`
 * (`transparent` → `black` → `transparent`), donc luminance stable Safari/Chrome,
 * avec des % un peu plus larges pour un fondu lisible sur grandes hauteurs.
 */
export function getBannerEdgeMaskStyle(
  edgeMask?: EdgeMaskConfig,
): CSSProperties | undefined {
  if (edgeMask == null || edgeMask.enabled === false) return undefined;

  let topPct = edgeMask?.topPercent ?? 30;
  let bottomPct = edgeMask?.bottomPercent ?? 30;
  if (topPct + bottomPct > 90) {
    const s = 90 / (topPct + bottomPct);
    topPct *= s;
    bottomPct *= s;
  }

  const t = +topPct.toFixed(2);
  const b = +bottomPct.toFixed(2);
  const maskGradient = `linear-gradient(to bottom, transparent 0%, black ${t}%, black ${100 - b}%, transparent 100%)`;

  return {
    WebkitMaskImage: maskGradient,
    maskImage: maskGradient,
    ...maskProps(),
    ...bannerMaskExtraProps(),
  };
}

export type EdgeMaskPxConfig = {
  enabled?: boolean;
  /** Épaisseur du fondu haut en px (petite valeur = moins d’image « mangée » sur les bords) */
  topPx?: number;
  bottomPx?: number;
};

function maskProps(): Pick<
  CSSProperties,
  | "WebkitMaskRepeat"
  | "maskRepeat"
  | "WebkitMaskSize"
  | "maskSize"
  | "WebkitMaskPosition"
  | "maskPosition"
> {
  return {
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  };
}

/** Construit un fondu haut/bas progressif (multi-stops) pour éviter la « bande » nette du dégradé 2 couleurs. */
function buildPxEdgeMaskGradient(topPx: number, bottomPx: number): string {
  const stops: string[] = [];

  if (topPx > 0) {
    const t1 = Math.max(1, Math.round(topPx * 0.22));
    const t2 = Math.max(t1 + 1, Math.round(topPx * 0.58));
    stops.push(
      `rgba(0,0,0,0) 0`,
      `rgba(0,0,0,0.28) ${t1}px`,
      `rgba(0,0,0,0.72) ${t2}px`,
      `rgba(0,0,0,1) ${topPx}px`,
    );
  } else {
    stops.push(`rgba(0,0,0,1) 0`);
  }

  if (bottomPx > 0) {
    const b1 = Math.max(1, Math.round(bottomPx * 0.22));
    const b2 = Math.max(b1 + 1, Math.round(bottomPx * 0.58));
    stops.push(
      `rgba(0,0,0,1) calc(100% - ${bottomPx}px)`,
      `rgba(0,0,0,0.72) calc(100% - ${b2}px)`,
      `rgba(0,0,0,0.28) calc(100% - ${b1}px)`,
      `rgba(0,0,0,0) 100%`,
    );
  } else {
    stops.push(`rgba(0,0,0,1) 100%`);
  }

  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

/**
 * Masque en **pixels** : fondu haut/bas avec rampe douce (pas un voile « en dur » sur quelques px).
 * Défaut ~72px — calibrable par appelant (bannières full-bleed, etc.).
 */
export function getEdgeMaskPxStyle(
  cfg?: EdgeMaskPxConfig,
): CSSProperties | undefined {
  if (cfg?.enabled === false) return undefined;

  const topPx = Math.max(0, cfg?.topPx ?? 72);
  const bottomPx = Math.max(0, cfg?.bottomPx ?? 72);
  if (topPx === 0 && bottomPx === 0) return undefined;

  const maskGradient = buildPxEdgeMaskGradient(topPx, bottomPx);

  return {
    WebkitMaskImage: maskGradient,
    maskImage: maskGradient,
    ...maskProps(),
  };
}
