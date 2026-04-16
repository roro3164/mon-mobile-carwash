import { Inter } from "next/font/google";

/**
 * Inter — tout le site Mobile CarWash (corps + titres).
 * Pour utiliser des fichiers .woff2/.ttf dans `public/mobile-carwash/fonts/`,
 * remplace ce bloc par `localFont()` pointant vers ces fichiers.
 */
export const fontMcw = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-mcw",
  display: "swap",
});
