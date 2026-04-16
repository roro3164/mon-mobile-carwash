import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Encode un chemin média pour usage dans src (img, Image, video).
 * `encodeURI` ne encode pas les espaces — sur Vercel (Linux) les URLs avec espaces/accents cassent souvent.
 * On encode chaque segment de chemin (après décodage éventuel) pour un fichier déjà en `%20` ou avec espaces bruts.
 */
export function toMediaSrc(path: string | undefined | null): string {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("//") ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }
  return path
    .split("/")
    .map((segment) => {
      if (segment === "") return segment;
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        try {
          return encodeURIComponent(segment);
        } catch {
          return segment;
        }
      }
    })
    .join("/");
}