"use client";

import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { mcwEase } from "@/components/mobile-carwash/McwMotion";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
  /** LCP : un seul slider en `true` sur la page si possible */
  priority?: boolean;
  /** Ratio portrait (plus haut que large), adapté à une grille 3 colonnes */
  portrait?: boolean;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  className = "",
  priority = false,
  portrait = true,
}: BeforeAfterSliderProps) {
  const [pct, setPct] = useState(50);
  const dragging = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const w = rect.width;
    if (w <= 0) return;
    const x = Math.min(Math.max(clientX - rect.left, 0), w);
    setPct(Math.round((x / w) * 100));
  }, []);

  const endDrag = useCallback(() => {
    dragging.current = false;
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    const onUp = () => {
      if (!dragging.current) return;
      endDrag();
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onUp);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
    };
  }, [endDrag, setFromClientX]);

  return (
    <motion.div
      className={`relative select-none ${className}`}
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.72, ease: mcwEase }}
    >
      <div
        ref={trackRef}
        className={
          portrait
            ? "relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 touch-none"
            : "relative h-[min(58vw,460px)] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 touch-none sm:h-[min(52vw,520px)] md:h-[min(48vw,600px)]"
        }
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragging.current = true;
          setFromClientX(e.clientX);
        }}
        role="presentation"
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          className="object-cover pointer-events-none"
          sizes={
            portrait
              ? "(max-width: 1023px) 96vw, 32vw"
              : "(max-width: 768px) 100vw, min(1024px, 90vw)"
          }
          priority={priority}
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            className="object-cover pointer-events-none"
            sizes={
              portrait
                ? "(max-width: 1023px) 96vw, 32vw"
                : "(max-width: 768px) 100vw, min(1024px, 90vw)"
            }
            priority={priority}
          />
        </div>

        <button
          type="button"
          aria-label="Faire glisser pour comparer avant et après"
          className="absolute top-0 bottom-0 z-10 w-10 -translate-x-1/2 cursor-ew-resize touch-none border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-[#85c28b]/80"
          style={{ left: `${pct}%` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
            dragging.current = true;
            setFromClientX(e.clientX);
          }}
        >
          <span className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-white shadow-md pointer-events-none" />
          <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-zinc-900/80 text-white shadow-lg pointer-events-none [&>svg]:shrink-0">
            <ArrowLeftRight className="size-[18px]" strokeWidth={2.25} aria-hidden />
          </span>
        </button>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-zinc-900/65 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/90">
          Avant
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-zinc-900/65 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/90">
          Après
        </span>
      </div>
      <p className="mt-2 text-center text-[11px] leading-snug text-zinc-500 sm:text-xs">
        Faites glisser pour comparer
      </p>
    </motion.div>
  );
}
