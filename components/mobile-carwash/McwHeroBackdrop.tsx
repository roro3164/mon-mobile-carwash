"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { mcwEase } from "@/components/mobile-carwash/McwMotion";

export type McwHeroBackdropProps = {
  /** Image de fond (si pas de vidéo) */
  src?: string;
  /** Vidéo MP4 en fond — prioritaire sur `src` */
  videoSrc?: string;
  /** Image affichée avant lecture / secours (recommandé avec `videoSrc`) */
  posterSrc?: string;
};

/** Fond hero : vidéo ou image, léger zoom-out + fondu au chargement */
export function McwHeroBackdrop({
  src,
  videoSrc,
  posterSrc,
}: McwHeroBackdropProps) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0, scale: 1.12 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.35, ease: mcwEase }}
    >
      {videoSrc ? (
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={posterSrc}
          aria-hidden
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : src ? (
        <Image
          src={src}
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
      ) : null}
    </motion.div>
  );
}
