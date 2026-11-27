"use client";

import React from "react";
import { Share2 } from "lucide-react";
import { SharePayload } from "@/lib/sharing/types";
import { useShare } from "@/context/share-context";

interface ShareTriggerButtonProps {
  payload: SharePayload;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function ShareTriggerButton({
  payload,
  label = "مشاركة",
  compact = false,
  className = "",
}: ShareTriggerButtonProps) {
  const { openShare } = useShare();

  return (
    <button
      type="button"
      onClick={() => openShare(payload)}
      aria-label={`مشاركة: ${payload.title}`}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-hairline bg-indigo-night/70 text-xs text-mist transition-colors hover:border-champagne/50 hover:text-ivory sm:text-sm ${
        compact ? "w-11 px-0" : "px-4"
      } ${className}`}
    >
      <Share2 className="h-4 w-4 text-champagne" strokeWidth={1.6} />
      {!compact && <span>{label}</span>}
    </button>
  );
}
