"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { mcwEase } from "@/components/mobile-carwash/McwMotion";

export type McwInnerHeroBreadcrumb = { href: string; label: string };

type McwInnerHeroProps = {
  src: string;
  alt: string;
  title: string;
  description?: string;
  breadcrumbs?: McwInnerHeroBreadcrumb[];
};

/** Héros pleine largeur avec image (pages blog, FAQ, etc.) */
export function McwInnerHero({
  src,
  alt,
  title,
  description,
  breadcrumbs,
}: McwInnerHeroProps) {
  return (
    <section className="relative min-h-[300px] overflow-hidden border-b border-white/10 md:min-h-[380px] lg:min-h-[440px]">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12, opacity: 0.88 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: mcwEase }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-br from-black/80 via-[#1a2740]/60 to-[#466ea9]/35"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_120%,rgba(133,194,139,0.12),transparent_55%)]"
          aria-hidden
        />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[inherit] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 md:pb-16 md:pt-36">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Fil d’Ariane" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm">
            {breadcrumbs.map((c, i) => (
              <span key={`${c.href}-${i}`} className="flex items-center gap-1.5">
                {i > 0 ? <span className="text-zinc-600">/</span> : null}
                <Link
                  href={c.href}
                  className="text-[#8eb4e8]/90 transition hover:text-[#b8d4f5]"
                >
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        ) : null}
        <motion.h1
          className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: mcwEase }}
        >
          {title}
        </motion.h1>
        {description ? (
          <motion.p
            className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-200/95"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.2, ease: mcwEase }}
          >
            {description}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
