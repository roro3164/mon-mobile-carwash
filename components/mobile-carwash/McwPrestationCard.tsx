"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PrestationCard } from "@/lib/mobile-carwash/home-copy";
import { mcwEase, McwImageReveal } from "@/components/mobile-carwash/McwMotion";

export function McwPrestationCard({
  card,
  index,
}: {
  card: PrestationCard;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.58,
        delay: index * 0.06,
        ease: mcwEase,
      }}
      whileHover={{
        y: -6,
        transition: { duration: 0.22, ease: mcwEase },
      }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br shadow-lg shadow-black/20 ${card.gradient}`}
    >
      <McwImageReveal
        className="relative aspect-[3/2] w-full shrink-0 rounded-t-2xl sm:aspect-[16/10]"
        zoom={1.1}
        delay={index * 0.05}
      >
        <Image
          src={card.image.src}
          alt={card.image.alt}
          fill
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </McwImageReveal>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-white">{card.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
          {card.body}
        </p>
        <Link
          href={`/mobile-carwash/services/${card.serviceSlug}`}
          className="mt-4 inline-flex text-sm font-medium text-[#6b8cc4] transition hover:text-[#8eb4e8]"
        >
          En savoir plus →
        </Link>
      </div>
    </motion.article>
  );
}
