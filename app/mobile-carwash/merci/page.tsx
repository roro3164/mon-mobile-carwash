import Link from "next/link";
import type { Metadata } from "next";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";

export const metadata: Metadata = {
  title: "Demande envoyée — Mobile CarWash",
  description:
    "Votre demande de réservation a bien été transmise. Nous vous recontactons rapidement.",
  robots: { index: false, follow: true },
};

export default function MobileCarWashMerciPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#85c28b]/20 text-3xl text-[#85c28b]">
        ✓
      </div>
      <h1 className="text-2xl font-bold text-white sm:text-3xl">
        Demande bien envoyée
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Nous vous recontactons rapidement pour confirmer le créneau et le tarif.
        En cas d&apos;urgence, appelez le{" "}
        <a
          href="tel:+33664896063"
          className="font-medium text-[#6b8cc4] hover:text-[#8eb4e8]"
        >
          06 64 89 60 63
        </a>
        .
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/mobile-carwash"
          className="inline-flex justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 hover:bg-white/5"
        >
          Retour à l&apos;accueil
        </Link>
        <McwGradientCta
          text="Nouvelle demande"
          linkUrl="/mobile-carwash/reservation"
          openInNewTab={false}
          shape="pill"
          className="justify-center sm:min-w-[200px]"
        />
      </div>
    </div>
  );
}
