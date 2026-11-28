"use client";

import React from "react";
import { PersistentYouTubeHost } from "@/components/chrome/PersistentYouTubeHost";
import { UniverseStateProvider } from "@/context/universe-state-context";
import { ShareProvider } from "@/context/share-context";

/**
 * Single consolidated client boundary for RootLayout.
 * Prevents Next.js 15 Webpack RSC client-manifest chunk mismatches
 * across stacked root providers while preserving persistent YouTube playback.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PersistentYouTubeHost />
      <UniverseStateProvider>
        <ShareProvider>{children}</ShareProvider>
      </UniverseStateProvider>
    </>
  );
}
