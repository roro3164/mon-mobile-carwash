import type { Metadata } from "next";
import { MobileCarWashHeader } from "@/components/mobile-carwash/MobileCarWashHeader";
import { McwAmbientOrbs } from "@/components/mobile-carwash/McwAmbientOrbs";
import { getMobileCarWashMetadataBase } from "@/lib/mobile-carwash/metadata-base";
import { fontMcw } from "@/lib/mobile-carwash/mcw-fonts";
import "./mcw-brand.css";

const mcwTitle = "Mobile CarWash — Lavage auto à domicile | Var & Alpes-Maritimes";
const mcwDescription =
  "Nettoyage intérieur et lavage à domicile à Toulon et dans tout le 83 (06 sur demande). Particuliers et professionnels, concessions.";

export const metadata: Metadata = {
  metadataBase: getMobileCarWashMetadataBase(),
  icons: {
    icon: "/mobile-carwash/logo.png",
    apple: "/mobile-carwash/logo.png",
  },
  themeColor: "#466ea9",
  title: {
    default: mcwTitle,
    template: "%s | Mobile CarWash",
  },
  description: mcwDescription,
  applicationName: "Mobile CarWash",
  authors: [{ name: "Mobile CarWash" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Mobile CarWash",
    title: mcwTitle,
    description: mcwDescription,
    url: "/mobile-carwash",
  },
  twitter: {
    card: "summary_large_image",
    title: mcwTitle,
    description: mcwDescription,
  },
};

const metadataBaseUrl = getMobileCarWashMetadataBase().toString().replace(/\/$/, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Mobile CarWash",
  description:
    "Lavage et nettoyage de véhicules à domicile dans le Var (83), Alpes-Maritimes (06) sur demande.",
  ...(metadataBaseUrl &&
    !metadataBaseUrl.includes("example.com") && {
      url: `${metadataBaseUrl}/mobile-carwash`,
    }),
  telephone: "+33664896063",
  address: {
    "@type": "PostalAddress",
    streetAddress: "31 rue Chevalier Paul",
    addressLocality: "Toulon",
    postalCode: "83000",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Var" },
    { "@type": "AdministrativeArea", name: "Alpes-Maritimes" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "17:00",
    },
  ],
};

export default function MobileCarWashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-mcw-brand
      className={`${fontMcw.variable} relative min-h-screen bg-black text-zinc-100 antialiased`}
      style={{ fontFamily: "var(--font-mcw), system-ui, sans-serif" }}
    >
      <McwAmbientOrbs />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative z-10">
        <MobileCarWashHeader />
        {children}
      </div>
    </div>
  );
}
