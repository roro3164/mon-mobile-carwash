"use client";

import type { MouseEventHandler } from "react";
import { cn } from "@/lib/utils";
import { openButtonLink } from "@/lib/open-button-link";
import "./McwGradientCta.css";

export const MCW_BLUE = "#466ea9";
export const MCW_GREEN = "#85c28b";

type McwGradientCtaProps = {
  text: string;
  linkUrl?: string;
  openInNewTab?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit";
  shape?: "pill" | "xl";
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeClass: Record<NonNullable<McwGradientCtaProps["size"]>, string> = {
  sm: "px-5 py-2 text-sm min-h-[40px]",
  md: "px-7 py-2.5 text-sm min-h-[44px]",
  lg: "px-10 py-3.5 text-base min-h-[52px]",
};

export function McwGradientCta({
  text,
  linkUrl,
  openInNewTab = false,
  onClick,
  disabled,
  loading,
  type = "button",
  shape = "pill",
  className,
  size = "md",
}: McwGradientCtaProps) {
  const handleClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    if (linkUrl) {
      openButtonLink(linkUrl, openInNewTab);
    }
    onClick?.(e);
  };

  const isPill = shape === "pill";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={handleClick}
      className={cn(
        "group relative isolate inline-flex w-auto items-center justify-center overflow-hidden font-semibold text-white",
        /* Fond de secours si le calque dégradé ne peint pas (même tons que le fill) */
        "bg-[linear-gradient(125deg,#466ea9_30%,#5d90a8_55%,#85c28b_100%)]",
        "shadow-[0_10px_36px_-10px_rgba(70,110,169,0.55),0_4px_14px_-6px_rgba(133,194,139,0.35)]",
        "transition-[transform,box-shadow] duration-300 ease-out",
        "hover:scale-[1.03] hover:shadow-[0_14px_44px_-8px_rgba(70,110,169,0.65),0_6px_20px_-4px_rgba(133,194,139,0.4)]",
        "active:scale-[0.98]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85c28b]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        "disabled:pointer-events-none disabled:opacity-45",
        isPill ? "rounded-full" : "rounded-xl",
        sizeClass[size],
        className,
      )}
    >
      {/* Dégradé animé + reflet */}
      <span
        className={cn(
          "absolute inset-0 z-0 mcw-gradient-btn-fill",
          "transition-transform duration-500 ease-out group-hover:scale-105",
        )}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-white/0 via-white/8 to-white/20 opacity-50 mix-blend-soft-light"
        aria-hidden
      />
      <span className="relative z-[2] tracking-wide drop-shadow-sm">{text}</span>
    </button>
  );
}
