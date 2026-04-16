/**
 * Fond noir + halos bleu / vert (lisibles comme sur une landing type Vista).
 * Calques fixes : base #020203 puis radiaux en rgba — ne dépend pas des variables CSS pour s’afficher.
 */
export function McwAmbientOrbs() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* 1) Noir — toujours sous tout */}
      <div className="absolute inset-0 bg-[#020203]" />

      {/* 2) Gradients radiaux (couche dédiée, opacité volontairement visible) */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 90% 70% at 88% 4%,
              rgba(70, 110, 169, 0.48) 0%,
              rgba(70, 110, 169, 0.12) 38%,
              transparent 60%
            ),
            radial-gradient(
              ellipse 85% 65% at 4% 96%,
              rgba(133, 194, 139, 0.4) 0%,
              rgba(133, 194, 139, 0.1) 40%,
              transparent 58%
            ),
            radial-gradient(
              ellipse 55% 50% at 52% 48%,
              rgba(90, 150, 175, 0.14) 0%,
              transparent 62%
            )
          `,
        }}
      />

      {/* 3) Volume : grosses zones floues (plus de contraste sur le noir) */}
      <div
        className="absolute -right-[12%] -top-[18%] h-[min(520px,58vw)] w-[min(520px,58vw)] rounded-full opacity-[0.35] blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(100, 145, 210, 0.95) 0%, rgba(70, 110, 169, 0.45) 42%, transparent 72%)",
        }}
      />
      <div
        className="absolute -bottom-[16%] -left-[14%] h-[min(480px,54vw)] w-[min(480px,54vw)] rounded-full opacity-[0.3] blur-[105px]"
        style={{
          background:
            "radial-gradient(circle, rgba(175, 220, 185, 0.85) 0%, rgba(133, 194, 139, 0.35) 45%, transparent 72%)",
        }}
      />
      <div className="absolute right-[4%] top-[36%] h-[min(220px,28vw)] w-[min(220px,28vw)] rounded-full bg-[#85c28b] opacity-[0.14] blur-[72px]" />
      <div
        className="absolute bottom-[6%] left-1/2 h-[min(320px,42vw)] w-[min(320px,42vw)] -translate-x-1/2 rounded-full opacity-[0.18] blur-[100px]"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(70, 110, 169, 0.75) 0%, transparent 68%)",
        }}
      />
    </div>
  );
}
