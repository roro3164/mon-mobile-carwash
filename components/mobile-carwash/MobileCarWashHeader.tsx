import Image from "next/image";
import Link from "next/link";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import { McwHeaderServicesSelect } from "@/components/mobile-carwash/McwHeaderServicesSelect";

const linkAfterServices = [
  { href: "/mobile-carwash#packs", label: "Packs" },
  { href: "/mobile-carwash/blog", label: "Blog" },
  { href: "/mobile-carwash/faq", label: "FAQ" },
  { href: "/mobile-carwash#resultats", label: "Résultats" },
  { href: "/mobile-carwash#avis", label: "Avis" },
  { href: "/mobile-carwash#contact", label: "Contact" },
];

const aboutLink = {
  href: "/mobile-carwash#a-propos",
  label: "À propos",
} as const;

export function MobileCarWashHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:gap-4 sm:px-6 sm:py-3">
        <Link
          href="/mobile-carwash"
          className="group flex shrink-0 items-center transition opacity-95 hover:opacity-100"
        >
          <span className="relative block h-12 w-[min(260px,calc(100vw-12rem))] sm:h-14 sm:w-[280px]">
            <Image
              src="/mobile-carwash/logo.png"
              alt="Mobile CarWash"
              fill
              className="object-contain object-left drop-shadow-[0_0_20px_rgba(70,110,169,0.25)]"
              sizes="(max-width: 640px) 260px, 280px"
              priority
            />
          </span>
        </Link>
        <nav
          aria-label="Principale"
          className="flex min-w-0 flex-1 items-center justify-end gap-3 text-sm sm:justify-center md:gap-4 lg:gap-6"
        >
          <div className="flex items-center gap-3 md:gap-4 lg:gap-6">
            <Link
              href={aboutLink.href}
              className="hidden shrink-0 text-sm text-zinc-300 transition hover:text-[#6b8cc4] md:inline"
            >
              {aboutLink.label}
            </Link>
            <McwHeaderServicesSelect />
            {linkAfterServices.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hidden shrink-0 text-sm text-zinc-300 transition hover:text-[#6b8cc4] md:inline"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
        <McwGradientCta
          text="Réserver"
          linkUrl="/mobile-carwash/reservation"
          openInNewTab={false}
          size="sm"
          shape="pill"
          className="shrink-0"
        />
      </div>
    </header>
  );
}
