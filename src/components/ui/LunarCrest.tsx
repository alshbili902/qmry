import React from "react";

interface LunarCrestProps {
  className?: string;
}

/**
 * Signature detail of Qamari:
 * A quiet, razor-thin champagne-gold crescent & star glyph (flat, no glow slop).
 */
export function LunarCrest({ className = "h-5 w-5" }: LunarCrestProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M15.4 4.2a7.9 7.9 0 1 0 4.4 13.8 6.5 6.5 0 1 1-4.4-13.8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.6" cy="7.2" r="1.05" fill="currentColor" />
    </svg>
  );
}
