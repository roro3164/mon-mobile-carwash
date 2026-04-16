"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { mcwEase } from "@/components/mobile-carwash/McwMotion";

type Item = { q: string; a: string };

export function McwFaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={item.q}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.42), ease: mcwEase }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/55 shadow-lg shadow-black/20 backdrop-blur-md"
          >
            <button
              type="button"
              className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.04]"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-white">{item.q}</span>
              <motion.span
                aria-hidden
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.28, ease: mcwEase }}
                className="mt-0.5 shrink-0 text-[#85c28b]"
              >
                <ChevronDown className="h-5 w-5" strokeWidth={2} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: mcwEase }}
                  className="overflow-hidden border-t border-white/5"
                >
                  <p className="px-5 pb-5 pt-3 text-sm leading-relaxed text-zinc-400">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
