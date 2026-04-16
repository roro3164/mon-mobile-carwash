"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { EdgeMaskConfig } from "@/lib/edge-mask-style";
import { getBannerEdgeMaskStyle } from "@/lib/edge-mask-style";
import { cn } from "@/lib/utils";
import { mcwEase } from "@/components/mobile-carwash/McwMotion";

/** Très généreux en hauteur — défaut `xl` (min-h px prioritaire pour effet visible partout) */
const BANNER_HEIGHT: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "min-h-[260px] h-[32vh] max-h-[420px] md:min-h-[300px] md:h-[36vh]",
  md: "min-h-[360px] h-[42vh] max-h-[580px] md:min-h-[420px] md:h-[46vh] md:max-h-[640px]",
  lg: "min-h-[420px] h-[48vh] max-h-[680px] md:min-h-[500px] md:h-[54vh] md:max-h-[780px]",
  xl: "min-h-[480px] h-[52vh] max-h-[760px] md:min-h-[560px] md:h-[58vh] md:max-h-[880px] lg:min-h-[620px] lg:max-h-[960px]",
};

type McwFullWidthBannerProps = {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  heightClassName?: string;
  priority?: boolean;
  className?: string;
  /**
   * Masque bordure (`getBannerEdgeMaskStyle`) : même dégradé que le CMS, fondus un peu plus larges par défaut (~30 %).
   * `enabled: false` pour une image sans masque.
   */
  edgeMask?: EdgeMaskConfig;
};

export function McwFullWidthBanner({
  src,
  alt,
  size = "xl",
  heightClassName,
  priority = false,
  className,
  edgeMask,
}: McwFullWidthBannerProps) {
  const h = heightClassName ?? BANNER_HEIGHT[size];

  const maskStyle = getBannerEdgeMaskStyle(
    edgeMask?.enabled === false
      ? undefined
      : {
          enabled: true,
          topPercent: edgeMask?.topPercent,
          bottomPercent: edgeMask?.bottomPercent,
        },
  );

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-black",
        className,
      )}
      aria-label={alt}
    >
      <motion.div
        className={cn("relative w-full overflow-hidden bg-black", h)}
        initial={{ opacity: 0, scale: 1.02 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: mcwEase }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center"
          style={maskStyle}
          sizes="100vw"
          quality={55}
          loading={priority ? undefined : "lazy"}
          priority={priority}
        />
      </motion.div>
    </section>
  );
}
