"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { mcwEase, McwImageReveal } from "@/components/mobile-carwash/McwMotion";

type Item = { src: string; alt: string };

export function McwShowcaseStrip({ items }: { items: readonly Item[] }) {
  return (
    <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4 lg:gap-8">
      {items.map((item, i) => (
        <motion.div
          key={item.src}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.55,
            delay: i * 0.11,
            ease: mcwEase,
          }}
          whileHover={{ y: -5, transition: { duration: 0.25 } }}
          className="group relative aspect-square min-w-0 w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-900/40 shadow-lg shadow-black/30"
        >
          <McwImageReveal
            className="absolute inset-0"
            zoom={1.08}
            delay={i * 0.04}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority={i === 0}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-[#466ea9]/10"
              aria-hidden
            />
          </McwImageReveal>
        </motion.div>
      ))}
    </div>
  );
}
