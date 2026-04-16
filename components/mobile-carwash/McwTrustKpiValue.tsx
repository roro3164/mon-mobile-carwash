"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

function parseKpi(value: string): { target: number; suffix: string } | null {
  const m = /^(\d+)(.*)$/.exec(value.trim());
  if (!m) return null;
  return { target: parseInt(m[1], 10), suffix: m[2] ?? "" };
}

type Props = {
  value: string;
  className?: string;
};

/**
 * Chiffre du bandeau confiance : compteur animé (style landing) au passage en vue.
 */
export function McwTrustKpiValue({ value, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseKpi(value), [value]);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!parsed) return;
    if (!inView) return;
    if (reduceMotion) {
      queueMicrotask(() => setDisplay(parsed.target));
      return;
    }
    queueMicrotask(() => setDisplay(0));
    const ctrl = animate(0, parsed.target, {
      duration: 1.85,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => ctrl.stop();
  }, [inView, parsed, reduceMotion]);

  if (!parsed) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  const fullLabel = `${parsed.target}${parsed.suffix}`;

  return (
    <span
      ref={ref}
      className={`inline-block min-h-[1.2em] tabular-nums ${className}`}
      aria-label={fullLabel}
    >
      <span aria-hidden>
        {display}
        {parsed.suffix}
      </span>
    </span>
  );
}
