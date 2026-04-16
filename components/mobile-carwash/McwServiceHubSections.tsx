import Image from "next/image";
import { Check } from "lucide-react";
import type { McwServiceDefinition } from "@/lib/mobile-carwash/services";

/** Bloc type « page artisan » : image + texte d’intro. */
export function McwServiceHubImageIntro({
  service,
}: {
  service: Pick<
    McwServiceDefinition,
    "hubTitle" | "hubParagraphs" | "hubBodyImage"
  >;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
      <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/35 lg:min-h-0 lg:max-h-[min(520px,70vh)]">
        <Image
          src={service.hubBodyImage.src}
          alt={service.hubBodyImage.alt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 46vw"
          priority={false}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-[#466ea9]/20"
          aria-hidden
        />
      </div>
      <div className="flex flex-col justify-center space-y-5 text-base leading-relaxed text-zinc-300">
        {service.hubParagraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

/** Page prestation × ville : image à gauche, texte à droite — hauteur image = hauteur du bloc texte (desktop). */
export function McwServiceCityImageIntro({
  image,
  paragraphs,
}: {
  image: { src: string; alt: string };
  paragraphs: string[];
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-12">
      <div className="relative isolate min-h-[240px] w-full self-stretch overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/35 lg:h-full lg:min-h-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-[#466ea9]/15"
          aria-hidden
        />
      </div>
      <div className="flex min-h-0 flex-col justify-center space-y-5 self-stretch text-base leading-relaxed text-zinc-300 sm:text-lg">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

/** Liste à puces détaillant la prestation (comme fiches artisan / BTP). */
export function McwServiceHubIncludes({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-8 shadow-xl shadow-black/25 md:p-10">
      <h2 className="mcw-section-title font-bold tracking-tight text-white">
        {title}
      </h2>
      <ul className="mt-7 space-y-3.5" role="list">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base leading-relaxed text-zinc-300">
            <Check
              className="mt-0.5 h-5 w-5 shrink-0 text-[#85c28b]"
              aria-hidden
              strokeWidth={2.25}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
