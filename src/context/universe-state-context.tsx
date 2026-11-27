"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface UniverseStateValue {
  favorites: string[];
  recentIds: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  recordVisit: (id: string) => void;
}

const FAVORITES_KEY = "qamari_universe_favorites_v1";
const RECENT_KEY = "qamari_universe_recent_v1";

const UniverseStateContext = createContext<UniverseStateValue | null>(null);

export function UniverseStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const rawFav = window.localStorage.getItem(FAVORITES_KEY);
      if (rawFav) {
        const parsed = JSON.parse(rawFav);
        if (Array.isArray(parsed)) setFavorites(parsed.filter((x) => typeof x === "string"));
      }
      const rawRec = window.localStorage.getItem(RECENT_KEY);
      if (rawRec) {
        const parsed = JSON.parse(rawRec);
        if (Array.isArray(parsed)) setRecentIds(parsed.filter((x) => typeof x === "string"));
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [id, ...prev];
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  const recordVisit = useCallback((id: string) => {
    setRecentIds((prev) => {
      const filtered = prev.filter((item) => item !== id);
      const next = [id, ...filtered].slice(0, 30);
      try {
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      recentIds,
      toggleFavorite,
      isFavorite,
      recordVisit,
    }),
    [favorites, recentIds, toggleFavorite, isFavorite, recordVisit]
  );

  return (
    <UniverseStateContext.Provider value={value}>
      {children}
    </UniverseStateContext.Provider>
  );
}

export function useUniverseState(): UniverseStateValue {
  const ctx = useContext(UniverseStateContext);
  if (!ctx) {
    throw new Error("useUniverseState must be used inside UniverseStateProvider");
  }
  return ctx;
}
