"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";

interface CinematicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "subtle";
  withArrow?: boolean;
  children: React.ReactNode;
}

export function CinematicButton({
  variant = "primary",
  withArrow = false,
  children,
  className = "",
  type = "button",
  ...props
}: CinematicButtonProps) {
  const base =
    "group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-7 py-3 text-sm sm:text-base font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 cursor-pointer";

  const variants = {
    primary:
      "bg-ivory text-void border border-champagne/40 hover:bg-champagne-soft hover:border-champagne",
    secondary:
      "bg-night/80 text-ivory border border-hairline-gold hover:bg-surface-raised hover:border-champagne/60",
    subtle:
      "bg-transparent text-mist border border-hairline hover:text-ivory hover:border-ivory/25",
  };

  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span>{children}</span>
      {withArrow && (
        <ArrowLeft
          size={17}
          strokeWidth={1.6}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-x-1"
        />
      )}
    </button>
  );
}
