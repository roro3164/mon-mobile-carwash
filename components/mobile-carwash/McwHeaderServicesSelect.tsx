"use client";

import type { ChangeEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MCW_SERVICES } from "@/lib/mobile-carwash/services";

/**
 * Même rendu visuel qu’un lien du header, avec une flèche — navigation vers les 3 pages hub.
 */
export function McwHeaderServicesSelect() {
  const router = useRouter();
  const pathname = usePathname();

  function onChange(e: ChangeEvent<HTMLSelectElement>) {
    const v = e.target.value;
    if (v) {
      router.push(`/mobile-carwash/services/${v}`);
    }
    e.target.value = "";
  }

  return (
    <div className="relative inline-flex shrink-0 cursor-pointer items-center rounded-sm text-sm text-zinc-300 outline-none transition hover:text-[#6b8cc4] focus-within:ring-2 focus-within:ring-[#6b8cc4]/80 focus-within:ring-offset-2 focus-within:ring-offset-black">
      <label htmlFor="mcw-header-services" className="sr-only">
        Services
      </label>
      <select
        id="mcw-header-services"
        key={pathname}
        defaultValue=""
        onChange={onChange}
        aria-label="Choisir une prestation"
        className="absolute inset-0 z-10 h-full min-h-5 w-full min-w-26 cursor-pointer opacity-0"
      >
        <option value="">Services</option>
        {MCW_SERVICES.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.hubTitle}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none flex select-none items-center gap-0.5 text-inherit"
        aria-hidden
      >
        Services
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 opacity-70"
          aria-hidden
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
