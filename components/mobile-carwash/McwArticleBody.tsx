"use client";

import { motion } from "framer-motion";
import { mcwEase } from "@/components/mobile-carwash/McwMotion";

export function McwArticleBody({
  paragraphs,
  className = "space-y-6 text-base leading-relaxed text-zinc-300",
}: {
  paragraphs: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      {paragraphs.map((p, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{
            duration: 0.52,
            delay: Math.min(i * 0.09, 0.35),
            ease: mcwEase,
          }}
        >
          {p}
        </motion.p>
      ))}
    </div>
  );
}
