"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * Live media-query match. `serverValue` is what the server render (and hydration) assumes,
 * so pick the safe default: e.g. assume reduced motion on the server so nothing animates
 * before we know.
 */
export function useMediaQuery(query: string, serverValue = false) {
  const subscribe = useMemo(
    () => (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => serverValue);
}

const noSubscribe = () => () => {};

/** The visitor's data-saver setting (Chrome/Android), read once. */
export function useSaveData() {
  return useSyncExternalStore(
    noSubscribe,
    () => Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData),
    () => false,
  );
}
