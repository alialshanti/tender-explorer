"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

const STORAGE_KEY = "tender-explorer:saved-ids";

// localStorage is an external store, so React reads it with useSyncExternalStore.
// The snapshot is the raw stored string: strings compare by value, so React only re-renders when it changes.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

// The server has no localStorage. React also uses this value while hydrating, so the HTML matches.
function getServerSnapshot() {
  return null;
}

function parseSavedIds(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    const isStringArray = Array.isArray(value) && value.every((item) => typeof item === "string");
    return isStringArray ? value : [];
  } catch {
    return [];
  }
}

function writeSavedIds(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage can be full or blocked (e.g. some private modes); the change is then not kept.
  }
  listeners.forEach((listener) => listener());
}

type SavedTendersContextValue = {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  isReady: boolean;
};

const SavedTendersContext = createContext<SavedTendersContextValue | null>(null);

export function SavedTendersProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const savedIds = useMemo(() => parseSavedIds(raw), [raw]);
  const isReady = raw !== null;

  function isSaved(id: string) {
    return savedIds.includes(id);
  }

  // Reads the stored ids, not the rendered ones, so two quick toggles never lose one.
  function toggleSaved(id: string) {
    const ids = parseSavedIds(getSnapshot());
    writeSavedIds(ids.includes(id) ? ids.filter((savedId) => savedId !== id) : [...ids, id]);
  }

  return (
    <SavedTendersContext.Provider value={{ savedIds, isSaved, toggleSaved, isReady }}>
      {children}
    </SavedTendersContext.Provider>
  );
}

export function useSavedTenders() {
  const context = useContext(SavedTendersContext);

  if (!context) {
    throw new Error("useSavedTenders must be used inside SavedTendersProvider");
  }

  return context;
}
