"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const mcwEase = [0.22, 1, 0.36, 1] as const;

/** Marge négative un peu large : déclenche l’animation avant que la section soit pile au milieu de l’écran */
const viewport = { once: true as const, margin: "-100px" as const };

const sectionVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 44 },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -52 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 52 },
    visible: { opacity: 1, x: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.94, y: 24 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
};

export type McwSectionMotion = keyof typeof sectionVariants;

/** Carte hero — entrée au chargement */
export function McwHeroPanel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.85, ease: mcwEase }}
      className="max-w-xl rounded-2xl border border-white/15 bg-black/45 p-6 shadow-2xl shadow-black/40 backdrop-blur-md ring-1 ring-[#466ea9]/30 sm:p-8"
    >
      {children}
    </motion.div>
  );
}

/** Sections — entrée au scroll (plusieurs styles) + léger recul hors viewport (sensation « sortie ») */
export function McwSection({
  id,
  className,
  children,
  motion: motionName = "fadeUp",
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  motion?: McwSectionMotion;
}) {
  const variants = sectionVariants[motionName];
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{ duration: 0.68, ease: mcwEase }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/** Grille / liste — enfants en cascade */
export function McwStagger({
  className,
  children,
  stagger = 0.07,
  delayChildren = 0.04,
}: {
  className?: string;
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function McwStaggerItem({
  children,
  className,
  slide = "up",
}: {
  children: ReactNode;
  className?: string;
  slide?: "up" | "left" | "right";
}) {
  const dir =
    slide === "left"
      ? { x: -20, y: 0 }
      : slide === "right"
        ? { x: 20, y: 0 }
        : { x: 0, y: 22 };
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...dir },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.48, ease: mcwEase },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Bloc scroll avec délai */
/**
 * Bloc image (souvent avec `Image` `fill`) : apparition + léger zoom-out au scroll.
 */
export function McwImageReveal({
  children,
  className,
  zoom = 1.07,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Échelle de départ (image « plus grande », puis ramenée à 1) */
  zoom?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: zoom }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-45px" }}
      transition={{ duration: 0.88, delay, ease: mcwEase }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

export function McwReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.55, delay, ease: mcwEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function McwFooter({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, ease: mcwEase }}
      className={className}
    >
      {children}
    </motion.footer>
  );
}
