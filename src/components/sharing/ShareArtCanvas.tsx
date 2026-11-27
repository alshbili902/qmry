"use client";

import React from "react";
import { ResolvedShareDesign, SharePayload } from "@/lib/sharing/types";

interface ShareArtCanvasProps {
  payload: SharePayload;
  design: ResolvedShareDesign;
  innerRef?: React.Ref<HTMLDivElement>;
}

/**
 * Scene-Aware High-Resolution Artwork Canvas.
 * Renders 6 genuinely distinct visual compositions (cosmic, garden, letter, memory, dreams, finale)
 * with adaptive Arabic RTL typography and subtle QAMARI signature branding.
 */
export function ShareArtCanvas({
  payload,
  design,
  innerRef,
}: ShareArtCanvasProps) {
  const { category, template, layoutMode, computedMinHeight, titleSizeClass, bodySizeClass } =
    design;

  const isCentered = layoutMode === "short-centered" || category === "finale";

  return (
    <div
      ref={innerRef}
      dir="rtl"
      lang="ar"
      style={{
        width: `${template.exportWidth}px`,
        minHeight: `${computedMinHeight}px`,
        background: template.backgroundCss,
        color: template.textColor,
      }}
      className="relative flex flex-col justify-between overflow-hidden rounded-2xl p-9 select-none"
    >
      {/* SCENE-SPECIFIC ARTISTIC DECORATIVE LAYER */}

      {/* 1. COSMIC & GALAXY DECORATION */}
      {category === "cosmic" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 540 680"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Glowing Moon in upper-left */}
          <defs>
            <radialGradient id="sc-moon-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor={template.accentSoftColor} stopOpacity="0.95" />
              <stop offset="48%" stopColor={template.accentColor} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050712" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="96" cy="96" r="110" fill="url(#sc-moon-glow)" />
          <circle cx="96" cy="96" r="34" fill={template.accentSoftColor} opacity="0.92" />
          {/* Subtle Golden Constellation */}
          <polyline
            points="390,72 440,54 484,96 456,148 412,130"
            fill="none"
            stroke={template.accentColor}
            strokeOpacity="0.42"
            strokeWidth="1"
          />
          {[
            [390, 72],
            [440, 54],
            [484, 96],
            [456, 148],
            [412, 130],
            [62, 560],
            [478, 540],
            [210, 84],
            [330, 610],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i < 5 ? 2.6 : 1.5}
              fill={i % 2 === 0 ? template.accentSoftColor : template.accentColor}
              opacity={i < 5 ? 0.85 : 0.55}
            />
          ))}
          {/* Orbital Hairline Arc */}
          <circle
            cx="270"
            cy="340"
            r="240"
            fill="none"
            stroke={template.accentColor}
            strokeOpacity="0.12"
            strokeDasharray="3 9"
          />
        </svg>
      )}

      {/* 2. ROMANTIC GARDEN DECORATION */}
      {category === "garden" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 540 680"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Delicate Floral Corner Silhouettes (kept away from text core) */}
          <g opacity="0.72" transform="translate(56, 56)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path
                key={a}
                d="M0 -34 C10 -20 12 -8 0 0 C-12 -8 -10 -20 0 -34 Z"
                fill={template.accentColor}
                fillOpacity="0.42"
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="0" r="6" fill={template.accentSoftColor} />
          </g>
          <g opacity="0.62" transform="translate(486, 618) scale(1.15)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path
                key={a}
                d="M0 -34 C10 -20 12 -8 0 0 C-12 -8 -10 -20 0 -34 Z"
                fill={template.accentColor}
                fillOpacity="0.38"
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="0" r="6" fill={template.secondaryColor} />
          </g>
          {/* Floating Soft Rose Petals */}
          {[
            [455, 110, 22],
            [92, 540, -30],
            [420, 490, 45],
            [140, 140, -18],
          ].map(([x, y, rot], idx) => (
            <ellipse
              key={idx}
              cx={x}
              cy={y}
              rx="10"
              ry="5"
              fill={template.accentColor}
              fillOpacity="0.36"
              transform={`rotate(${rot} ${x} ${y})`}
            />
          ))}
        </svg>
      )}

      {/* 3. LOVE LETTERS STATIONERY DECORATION */}
      {category === "letter" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 540 700"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          {/* Envelope Flap Hairline */}
          <path
            d="M24 24 L270 112 L516 24"
            fill="none"
            stroke={template.accentColor}
            strokeOpacity="0.26"
            strokeWidth="1.2"
          />
          {/* Wax Seal Crest */}
          <circle
            cx="270"
            cy="112"
            r="19"
            fill={template.secondaryColor}
            fillOpacity={template.isLightStationery ? 0.16 : 0.28}
            stroke={template.accentColor}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M274 103 A9 9 0 1 0 278 120 A7 7 0 1 1 274 103 Z"
            fill={template.accentColor}
            opacity="0.88"
          />
        </svg>
      )}

      {/* 4. DREAMS & WISHES DECORATION */}
      {category === "dreams" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 540 680"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Floating Lanterns in Corners */}
          <g transform="translate(82, 108)" opacity="0.8">
            <path
              d="M-15 -20 C-10 -28 10 -28 15 -20 L19 14 C14 22 -14 22 -19 14 Z"
              fill={template.accentColor}
              fillOpacity="0.55"
              stroke={template.accentSoftColor}
              strokeWidth="1"
            />
            <ellipse cx="0" cy="8" rx="6" ry="8" fill={template.accentSoftColor} />
          </g>
          <g transform="translate(462, 152) scale(0.75)" opacity="0.65">
            <path
              d="M-15 -20 C-10 -28 10 -28 15 -20 L19 14 C14 22 -14 22 -19 14 Z"
              fill={template.accentColor}
              fillOpacity="0.5"
              stroke={template.accentSoftColor}
              strokeWidth="1"
            />
          </g>
          {/* Wispy Clouds */}
          <ellipse cx="140" cy="610" rx="180" ry="32" fill={template.secondaryColor} fillOpacity="0.08" />
          <ellipse cx="420" cy="580" rx="170" ry="28" fill={template.accentColor} fillOpacity="0.07" />
        </svg>
      )}

      {/* 5. FINAL SURPRISE LUXURY EDITION DECORATION */}
      {category === "finale" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 540 740"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="finale-gold-moon" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#fcf0d2" stopOpacity="0.95" />
              <stop offset="52%" stopColor="#e8ca8e" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#050610" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Grand Luminous Golden Moon */}
          <circle cx="270" cy="118" r="115" fill="url(#finale-gold-moon)" />
          <circle cx="270" cy="118" r="36" fill="#fcf0d2" opacity="0.95" />
          {/* Delicate Luminous Heart Star Constellation */}
          <path
            d="M270 198 L242 174 L222 150 L220 126 L236 112 L256 112 L270 128 L284 112 L304 112 L320 126 L318 150 L298 174 Z"
            fill="none"
            stroke="#e8ca8e"
            strokeOpacity="0.5"
            strokeWidth="1.1"
          />
          {/* Floating Dusty-Rose Petals */}
          {[
            [74, 150, 28],
            [470, 180, -24],
            [92, 620, -35],
            [456, 610, 32],
          ].map(([x, y, r], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="9"
              ry="4.5"
              fill="#d48a9b"
              fillOpacity="0.48"
              transform={`rotate(${r} ${x} ${y})`}
            />
          ))}
        </svg>
      )}

      {/* Elegant Outer & Inner Architectural Hairline Frame */}
      <div
        aria-hidden="true"
        style={{ borderColor: template.borderColor }}
        className="pointer-events-none absolute inset-4 rounded-xl border"
      />
      {(category === "letter" || category === "finale") && (
        <div
          aria-hidden="true"
          style={{ borderColor: template.borderColor, opacity: 0.45 }}
          className="pointer-events-none absolute inset-6 rounded-lg border"
        />
      )}

      {/* TOP EYEBROW & CATEGORY TAG */}
      <div
        className={`relative z-10 flex items-center justify-between text-xs ${
          category === "letter" ? "pt-16" : category === "finale" ? "pt-36" : "pt-2"
        }`}
      >
        <span style={{ color: template.accentColor }} className="font-medium">
          {payload.eyebrow ?? "إلى قمري"}
        </span>
        <span
          style={{
            borderColor: template.borderColor,
            color: template.mutedTextColor,
          }}
          className="rounded-md border px-2 py-0.5 text-[11px]"
        >
          {design.categoryLabelAr}
        </span>
      </div>

      {/* MAIN CONTENT FOCAL AREA */}
      <div
        className={`relative z-10 my-7 flex flex-1 flex-col justify-center space-y-5 ${
          isCentered ? "text-center" : "text-start"
        }`}
      >
        {/* MEMORY PHOTOGRAPH FRAME (Preserves original image accurately) */}
        {category === "memory" && payload.imageSrc && (
          <div
            style={{ borderColor: template.borderColor }}
            className="mx-auto w-full max-w-[380px] overflow-hidden rounded-xl border bg-[#050712]/70 p-2.5 shadow-xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-void">
              <img
                src={payload.imageSrc}
                alt={payload.imageAlt ?? payload.title}
                crossOrigin="anonymous"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Title */}
        <h2
          style={{
            color:
              category === "finale"
                ? template.accentSoftColor
                : template.textColor,
          }}
          className={`font-poetic font-normal ${titleSizeClass}`}
        >
          {payload.title}
        </h2>

        {/* Subtle ornamental divider */}
        <div
          className={`flex items-center gap-2 ${
            isCentered ? "justify-center" : "justify-start"
          }`}
          aria-hidden="true"
        >
          <span
            style={{ backgroundColor: template.accentColor, opacity: 0.55 }}
            className="h-[1px] w-12"
          />
          <span
            style={{ backgroundColor: template.accentColor }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span
            style={{ backgroundColor: template.accentColor, opacity: 0.55 }}
            className="h-[1px] w-12"
          />
        </div>

        {/* Message Body (Adaptive sizing, preserves line breaks & Arabic RTL shaping) */}
        <p
          style={{ color: template.textColor }}
          className={`whitespace-pre-line ${
            category === "letter" || layoutMode === "editorial-long"
              ? "font-narrative"
              : "font-poetic"
          } ${bodySizeClass}`}
        >
          {payload.body}
        </p>

        {/* Handwritten / Poetic Closing */}
        {payload.closing && (
          <p
            style={{ color: template.accentColor }}
            className="font-handwritten pt-2 text-2xl"
          >
            {payload.closing}
          </p>
        )}
      </div>

      {/* SUBTLE QAMARI BRANDING FOOTER */}
      <div
        style={{
          borderColor: template.borderColor,
          color: template.mutedTextColor,
        }}
        className="relative z-10 flex items-center justify-between border-t pt-4 text-xs"
      >
        <span className="font-poetic text-sm" style={{ color: template.accentColor }}>
          إلى قمري
        </span>
        <span className="text-[11px] opacity-80">
          <bdi dir="ltr">TO MY MOON</bdi>
        </span>
      </div>
    </div>
  );
}
