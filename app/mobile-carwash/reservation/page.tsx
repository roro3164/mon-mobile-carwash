import { Suspense } from "react";
import { ReservationWizard } from "@/components/mobile-carwash/ReservationWizard";

export default function MobileCarWashReservationPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-24 text-center text-sm text-zinc-400">
          Chargement du formulaire…
        </div>
      }
    >
      <ReservationWizard />
    </Suspense>
  );
}
