import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mobile CarWash — Lavage auto à domicile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Couleurs logo : bleu #466ea9 · vert #85c28b */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background:
            "linear-gradient(135deg, #0a0f18 0%, #152a4a 42%, #1a3328 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg, #466ea9, #85c28b)",
            }}
          />
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#fafafa",
              letterSpacing: "-0.02em",
            }}
          >
            Mobile CarWash
          </span>
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
            maxWidth: 900,
            letterSpacing: "-0.03em",
          }}
        >
          Lavage & nettoyage auto à domicile
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 26,
            color: "#b4c8e8",
          }}
        >
          Var (83) · Alpes-Maritimes (06) sur demande
        </div>
      </div>
    ),
    { ...size }
  );
}
