"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { SharePayload } from "@/lib/sharing/types";
import { ShareDialog } from "@/components/sharing/ShareDialog";

interface ShareContextValue {
  openShare: (payload: SharePayload) => void;
  closeShare: () => void;
}

const ShareContext = createContext<ShareContextValue | null>(null);

export function ShareProvider({ children }: { children: React.ReactNode }) {
  const [activePayload, setActivePayload] = useState<SharePayload | null>(null);

  const openShare = useCallback((payload: SharePayload) => {
    setActivePayload(payload);
  }, []);

  const closeShare = useCallback(() => {
    setActivePayload(null);
  }, []);

  return (
    <ShareContext.Provider value={{ openShare, closeShare }}>
      {children}
      <ShareDialog payload={activePayload} onClose={closeShare} />
    </ShareContext.Provider>
  );
}

export function useShare(): ShareContextValue {
  const ctx = useContext(ShareContext);
  if (!ctx) {
    throw new Error("useShare must be used inside ShareProvider");
  }
  return ctx;
}
