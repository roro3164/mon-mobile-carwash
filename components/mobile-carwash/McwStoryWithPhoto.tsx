"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { mcwEase, McwImageReveal } from "@/components/mobile-carwash/McwMotion";

type Props = {
  title: string;
  paragraphs: string[];
  imageSrc: string;
  imageAlt: string;
};

export function McwStoryWithPhoto({ title, paragraphs, imageSrc, imageAlt }: Props) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch lg:gap-14">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.72, ease: mcwEase }}
        className="flex flex-col"
      >
        <h2 className="mcw-section-title text-center font-bold text-white lg:text-left">
          {title}
        </h2>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-zinc-400 lg:mt-10">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 * i, ease: mcwEase }}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 48, rotate: 0.2 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.75, ease: mcwEase, delay: 0.08 }}
        className="relative mx-auto flex w-full max-w-lg min-h-0 flex-col lg:mx-0 lg:max-w-none lg:h-full"
      >
        <McwImageReveal
          className="relative min-h-[240px] w-full flex-1 overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-[#466ea9]/20 ring-1 ring-[#85c28b]/20 lg:min-h-0 lg:h-full"
          zoom={1.09}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover object-center transition duration-[1.1s] ease-out hover:scale-[1.03]"
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority={false}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-[#466ea9]/20"
            aria-hidden
          />
        </McwImageReveal>
      </motion.div>
    </div>
  );
}
