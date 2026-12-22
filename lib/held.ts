"use client";

import { useSyncExternalStore } from "react";

/** The three systems visitors can try to break. */
export const SYSTEMS = [
  { id: "tickvane", name: "TickVane" },
  { id: "loadpulse", name: "LoadPulse" },
  { id: "manakamana", name: "Manakamana" },
] as const;

export type SystemId = (typeof SYSTEMS)[number]["id"];

const NONE: readonly SystemId[] = [];
let held = NONE;
const listeners = new Set<() => void>();

/** Records that a visitor tried to break a system and it held. */
export function markHeld(id: SystemId): void {
  if (held.includes(id)) return;
  held = [...held, id];
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useHeld = () => useSyncExternalStore(subscribe, () => held, () => NONE);
