/**
 * POST /api/mobile-carwash/reservation
 * Enregistre une demande de réservation / devis et notifie l’entreprise par e-mail si SMTP est configuré.
 */

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type Body = {
  mainService: string;
  vehicleKind: string | null;
  packId: string | null;
  isDevis: boolean;
  optiques: boolean;
  canapeAddon: boolean;
  pro: boolean;
  address: string;
  zip: string;
  city: string;
  slotNote: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: { user, pass },
  });
}

function buildText(payload: Body): string {
  return [
    "Nouvelle demande — Mobile CarWash",
    "",
    `Nom : ${payload.name}`,
    `Téléphone : ${payload.phone}`,
    payload.email ? `E-mail : ${payload.email}` : "",
    "",
    `Prestation : ${payload.mainService}`,
    payload.vehicleKind ? `Véhicule : ${payload.vehicleKind}` : "",
    payload.isDevis ? "→ Devis demandé" : `Formule : ${payload.packId ?? "—"}`,
    `Options : ${[payload.optiques && "optiques", payload.canapeAddon && "canapé"].filter(Boolean).join(", ") || "aucune"}`,
    payload.pro ? "Client professionnel : oui" : "",
    "",
    `Lieu : ${payload.address}, ${payload.zip} ${payload.city}`,
    `Créneau / notes horaires : ${payload.slotNote || "—"}`,
    `Notes : ${payload.notes || "—"}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(req: Request) {
  let json: Body;
  try {
    json = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "JSON invalide" }, { status: 400 });
  }

  if (!json.name?.trim() || !json.phone?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Nom et téléphone requis" },
      { status: 400 }
    );
  }

  const text = buildText(json);
  const notifyTo =
    process.env.MOBILE_CARWASH_NOTIFY_EMAIL?.trim() || process.env.GMAIL_USER;

  const transporter = getTransporter();
  if (transporter && notifyTo) {
    try {
      await transporter.sendMail({
        from: `"Mobile CarWash site" <${process.env.GMAIL_USER}>`,
        to: notifyTo,
        replyTo: json.email?.trim() || undefined,
        subject: `[Mobile CarWash] Demande — ${json.name}`,
        text,
      });
    } catch (e) {
      console.error("[mobile-carwash/reservation] e-mail:", e);
      return NextResponse.json(
        { ok: false, error: "Envoi e-mail impossible. Réessayez ou appelez le 06 64 89 60 63." },
        { status: 502 }
      );
    }
  } else {
    console.info("[mobile-carwash/reservation] Pas de SMTP ou MOBILE_CARWASH_NOTIFY_EMAIL — log uniquement");
    console.info(text);
  }

  return NextResponse.json({ ok: true });
}
