"use client";

import React, { useEffect, useRef } from "react";
import { qamariAudio } from "@/lib/audio-engine";

/**
 * Single persistent YouTube IFrame Player mount point hosted in root layout.tsx.
 * Never unmounts during scene or route transitions, preventing duplicate instances
 * and preserving uninterrupted background playback across the entire experience.
 */
export function PersistentYouTubeHost() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      qamariAudio.attachHostElement(containerRef.current);
    }
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 z-[-1] h-px w-px overflow-hidden opacity-0"
    >
      <div ref={containerRef} id="qamari-yt-player-host" />
    </div>
  );
}
