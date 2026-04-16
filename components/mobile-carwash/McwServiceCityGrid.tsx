"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { mcwEase, McwImageReveal } from "@/components/mobile-carwash/McwMotion";
import { MCW_CITIES } from "@/lib/mobile-carwash/cities";
import type { McwServiceSlug } from "@/lib/mobile-carwash/services";
import { MCW_ZONE_CARD_IMAGES } from "@/lib/mobile-carwash/zone-card-images";
import { cn } from "@/lib/utils";

type Props = { serviceSlug: McwServiceSlug };

/** Dernière carte seule sur la ligne : centrée (grille 2 ou 3 colonnes). */
const lastCityCardLayout =
  "sm:col-span-2 sm:flex sm:justify-center lg:col-span-1 lg:col-start-2 lg:block";

const lastCityCardLinkWidth =
  "sm:mx-auto sm:w-full sm:max-w-[calc((100%-1.25rem)/2)] lg:mx-0 lg:max-w-none";

export function McwServiceCityGrid({ serviceSlug }: Props) {
  const last = MCW_CITIES.length - 1;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {MCW_CITIES.map((c, i) => {
        const img = MCW_ZONE_CARD_IMAGES[i]!;
        const isLast = i === last;
        return (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.52,
              delay: Math.min(i * 0.05, 0.35),
              ease: mcwEase,
            }}
            className={cn(isLast && lastCityCardLayout)}
          >
            <Link
              href={`/mobile-carwash/services/${serviceSlug}/${c.slug}`}
              className={cn(
                "group block overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/45 shadow-lg shadow-black/30 transition hover:border-[#466ea9]/40",
                isLast && lastCityCardLinkWidth,
              )}
            >
              <McwImageReveal
                className="relative aspect-[3/2] w-full"
                zoom={1.06}
                delay={i * 0.02}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  aria-hidden
                />
              </McwImageReveal>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="font-semibold text-white">{c.name}</span>
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-zinc-400">
                  {c.dept}
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
