import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Évite que Turbopack remonte au monorepo parent (middleware, lockfile). */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },

  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },

  /** Anciennes URL zones → pages prestations (canonique). */
  async redirects() {
    return [
      {
        source: "/mobile-carwash/zones/:citySlug/:serviceSlug",
        destination: "/mobile-carwash/services/:serviceSlug/:citySlug",
        permanent: true,
      },
      {
        source: "/mobile-carwash/zones/:slug",
        destination:
          "/mobile-carwash/services/nettoyage-vehicule-domicile/:slug",
        permanent: true,
      },
      {
        source: "/mobile-carwash/zones",
        destination: "/mobile-carwash/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
