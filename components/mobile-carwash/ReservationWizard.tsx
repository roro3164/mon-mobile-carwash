"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import { useEffect, useMemo, useRef, useState } from "react";
import { getCityBySlug } from "@/lib/mobile-carwash/cities";

const STEPS = [
  "Prestation",
  "Formule",
  "Options",
  "Lieu & créneau",
  "Confirmation",
] as const;

type VehicleKind =
  | "citadine"
  | "berline"
  | "suv"
  | "monospace"
  | "utilitaire"
  | null;
type MainService =
  | "vehicule"
  | "canape"
  | "optiques"
  | "autre"
  | null;

export function ReservationWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const didPrefillFromUrl = useRef(false);
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mainService, setMainService] = useState<MainService>(null);
  const [vehicleKind, setVehicleKind] = useState<VehicleKind>(null);
  const [packId, setPackId] = useState<string | null>(null);
  const [optiques, setOptiques] = useState(false);
  const [canapeAddon, setCanapeAddon] = useState(false);
  const [address, setAddress] = useState("");
  const [zip, setZip] = useState("");
  const [city, setCity] = useState("");
  const [slotNote, setSlotNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [pro, setPro] = useState(false);

  useEffect(() => {
    if (didPrefillFromUrl.current) return;
    const ville = searchParams.get("ville");
    const prestation = searchParams.get("prestation");
    let applied = false;
    if (ville) {
      const c = getCityBySlug(ville);
      if (c) {
        setCity(c.name);
        if (c.suggestedPostalCode) setZip(c.suggestedPostalCode);
        applied = true;
      }
    }
    if (
      prestation === "vehicule" ||
      prestation === "canape" ||
      prestation === "optiques"
    ) {
      setMainService(prestation);
      applied = true;
    }
    if (applied) didPrefillFromUrl.current = true;
  }, [searchParams]);

  const isDevis = useMemo(() => {
    if (mainService === "autre") return true;
    if (vehicleKind === "utilitaire") return true;
    return false;
  }, [mainService, vehicleKind]);

  const canNext = useMemo(() => {
    if (step === 0) {
      if (!mainService) return false;
      if (mainService === "vehicule" && !vehicleKind) return false;
      if (mainService === "vehicule" && vehicleKind === "utilitaire") return true;
      return mainService !== null;
    }
    if (step === 1) {
      if (isDevis) return true;
      return packId !== null;
    }
    if (step === 2) return true;
    if (step === 3) {
      return address.trim().length > 3 && zip.trim().length >= 4;
    }
    if (step === 4) {
      return name.trim().length > 1 && phone.trim().length > 9;
    }
    return true;
  }, [step, mainService, vehicleKind, packId, isDevis, address, zip, name, phone]);

  function next() {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  }
  function back() {
    if (step > 0) setStep((s) => s - 1);
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/mobile-carwash"
          className="text-sm text-[#6b8cc4] hover:text-[#8eb4e8]"
        >
          ← Retour au site
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-white sm:text-3xl">
        Réservation
      </h1>
      <p className="mt-1 text-sm text-zinc-400">
        Quelques étapes pour préparer votre intervention.
      </p>

      <ol className="mt-8 flex flex-wrap gap-2">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
              i === step
                ? "bg-[#466ea9]/30 text-[#dce8f7] ring-1 ring-[#466ea9]/50"
                : i < step
                  ? "bg-[#85c28b]/20 text-[#c8e8cc]"
                  : "bg-zinc-800 text-zinc-500"
            }`}
          >
            <span className="opacity-70">{i + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900/50 p-6 shadow-xl backdrop-blur-sm">
        {step === 0 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white">
              Que souhaitez-vous nettoyer ?
            </h2>
            <div className="grid gap-3">
              {(
                [
                  ["vehicule", "Véhicule (intérieur / packs)"],
                  ["canape", "Canapé"],
                  ["optiques", "Optiques & phares uniquement"],
                  ["autre", "Autre (devis)"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMainService(id);
                    if (id !== "vehicule") setVehicleKind(null);
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                    mainService === id
                      ? "border-[#85c28b]/60 bg-[#85c28b]/10 text-white"
                      : "border-white/10 bg-zinc-800/35 text-zinc-300 hover:border-white/20"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {mainService === "vehicule" && (
              <div className="space-y-2">
                <p className="text-sm text-zinc-400">Type de véhicule</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(
                    [
                      ["citadine", "Citadine"],
                      ["berline", "Berline"],
                      ["suv", "SUV"],
                      ["monospace", "Monospace"],
                      ["utilitaire", "Utilitaire (devis)"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setVehicleKind(id)}
                      className={`rounded-lg border px-3 py-2 text-sm ${
                        vehicleKind === id
                          ? "border-[#466ea9]/60 bg-[#466ea9]/10 text-white"
                          : "border-white/10 text-zinc-400 hover:border-white/20"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={pro}
                onChange={(e) => setPro(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-600 bg-zinc-800 text-[#85c28b]"
              />
              Je suis un professionnel (concession, flotte…)
            </label>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white">Formule</h2>
            {isDevis ? (
              <p className="text-sm leading-relaxed text-zinc-400">
                Cette prestation fera l&apos;objet d&apos;un{" "}
                <strong className="text-zinc-200">devis personnalisé</strong>.
                Poursuivez pour nous transmettre les informations : nous vous
                recontactons rapidement.
              </p>
            ) : (
              <div className="space-y-3">
                {(
                  [
                    [
                      "essentiel",
                      "Intérieur essentiel",
                      "Aspiration, surfaces plastiques, vitres intérieures, seuils — à partir de 89 €",
                    ],
                    [
                      "complet",
                      "Intérieur complet",
                      "Essentiel + shampoing sièges/tapis, finitions — à partir de 129 €",
                    ],
                    [
                      "premium",
                      "Intérieur premium",
                      "Complet + soins cuir/alcantara, parfum — à partir de 169 €",
                    ],
                  ] as const
                ).map(([id, title, desc]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPackId(id)}
                    className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                      packId === id
                        ? "border-[#85c28b]/60 bg-[#85c28b]/10"
                        : "border-white/10 bg-zinc-800/25 hover:border-white/20"
                    }`}
                  >
                    <div className="font-medium text-white">{title}</div>
                    <div className="mt-1 text-xs text-zinc-400">{desc}</div>
                  </button>
                ))}
                <p className="text-xs text-zinc-500">
                  Tarifs indicatifs selon véhicule ; devis précis à la validation.
                </p>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white">
              Options complémentaires
            </h2>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={optiques}
                onChange={(e) => setOptiques(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-zinc-600 bg-zinc-800 text-[#85c28b]"
              />
              <span>
                <span className="font-medium text-white">
                  Rénovation optiques / phares
                </span>
                <span className="block text-zinc-500">
                  À partir de 39 € selon état
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={canapeAddon}
                onChange={(e) => setCanapeAddon(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-zinc-600 bg-zinc-800 text-[#85c28b]"
              />
              <span>
                <span className="font-medium text-white">
                  Ajout nettoyage canapé (même lieu)
                </span>
                <span className="block text-zinc-500">Sur devis ou forfait</span>
              </span>
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">
              Lieu & créneau souhaité
            </h2>
            <div>
              <label className="text-xs text-zinc-500">Adresse d&apos;intervention</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-[#466ea9]/50 focus:outline-none"
                placeholder="Numéro et rue"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs text-zinc-500">Code postal</label>
                <input
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white focus:border-[#466ea9]/50 focus:outline-none"
                  placeholder="83000"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500">Ville</label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white focus:border-[#466ea9]/50 focus:outline-none"
                  placeholder="Toulon"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-zinc-500">
                Créneau ou contraintes horaires
              </label>
              <textarea
                value={slotNote}
                onChange={(e) => setSlotNote(e.target.value)}
                rows={3}
                className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-[#466ea9]/50 focus:outline-none"
                placeholder="Ex. matinée, après 17h, week-end…"
              />
            </div>
            <p className="text-xs text-zinc-500">
              Zone : Var (83) ; Alpes-Maritimes (06) sur demande selon distance.
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Confirmation</h2>
            <p className="text-sm text-zinc-400">
              {isDevis
                ? "Demande de devis — nous vous recontactons sous 24 h ouvrées."
                : "Récapitulatif de votre demande de réservation."}
            </p>
            <div className="rounded-lg border border-white/10 bg-zinc-800/35 p-4 text-sm text-zinc-300">
              <p>
                <span className="text-zinc-500">Prestation :</span>{" "}
                {mainService ?? "—"}
                {vehicleKind ? ` · ${vehicleKind}` : ""}
              </p>
              {!isDevis && (
                <p>
                  <span className="text-zinc-500">Formule :</span>{" "}
                  {packId ?? "—"}
                </p>
              )}
              <p>
                <span className="text-zinc-500">Options :</span>{" "}
                {[optiques && "optiques", canapeAddon && "canapé"]
                  .filter(Boolean)
                  .join(", ") || "aucune"}
              </p>
              <p>
                <span className="text-zinc-500">Lieu :</span> {address},{" "}
                {zip} {city}
              </p>
              {pro && <p className="text-[#85c28b]/90">Client professionnel</p>}
            </div>
            <div>
              <label className="text-xs text-zinc-500">Nom</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white focus:border-[#466ea9]/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Téléphone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white focus:border-[#466ea9]/50 focus:outline-none"
                placeholder="06 …"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500">E-mail (optionnel)</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white focus:border-[#466ea9]/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800/45 px-3 py-2 text-sm text-white focus:border-[#466ea9]/50 focus:outline-none"
                placeholder="Marque/modèle du véhicule, accès parking…"
              />
            </div>
            <p className="text-xs text-zinc-500">
              En validant, vous acceptez d&apos;être recontacté pour confirmer
              créneau et tarif définitif. Aucun paiement en ligne à cette étape.{" "}
              <Link
                href="/mobile-carwash/confidentialite"
                className="text-[#6b8cc4] underline underline-offset-2 hover:text-[#8eb4e8]"
              >
                Politique de confidentialité
              </Link>
            </p>
            {submitError && (
              <p className="text-sm text-red-400" role="alert">
                {submitError}
              </p>
            )}
            <McwGradientCta
              text={submitting ? "Envoi…" : "Envoyer la demande"}
              disabled={!canNext || submitting}
              shape="xl"
              className="w-full"
              onClick={async () => {
                if (!canNext || submitting) return;
                setSubmitError(null);
                setSubmitting(true);
                try {
                  const res = await fetch("/api/mobile-carwash/reservation", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      mainService: mainService ?? "",
                      vehicleKind,
                      packId,
                      isDevis,
                      optiques,
                      canapeAddon,
                      pro,
                      address,
                      zip,
                      city,
                      slotNote,
                      name: name.trim(),
                      phone: phone.trim(),
                      email: email.trim(),
                      notes: notes.trim(),
                    }),
                  });
                  const data = (await res.json().catch(() => ({}))) as {
                    ok?: boolean;
                    error?: string;
                  };
                  if (!res.ok || !data.ok) {
                    setSubmitError(
                      data.error ??
                        "Envoi impossible. Réessayez ou appelez le 06 64 89 60 63."
                    );
                    return;
                  }
                  router.push("/mobile-carwash/merci");
                } catch {
                  setSubmitError(
                    "Erreur réseau. Vérifiez votre connexion ou appelez-nous."
                  );
                } finally {
                  setSubmitting(false);
                }
              }}
            />
          </div>
        )}
      </div>

      {step < 4 && (
        <div className="mt-6 flex justify-between gap-4">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="rounded-xl border border-white/15 px-5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/5 disabled:opacity-30"
          >
            Retour
          </button>
          <McwGradientCta
            text="Continuer"
            shape="xl"
            size="sm"
            disabled={!canNext}
            onClick={next}
          />
        </div>
      )}
    </div>
  );
}
