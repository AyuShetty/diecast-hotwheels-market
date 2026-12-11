"use client";

import { useCallback, useSyncExternalStore } from "react";

const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();
const listeners = new Map<string, Set<() => void>>();

function subscribe(key: string, callback: () => void): () => void {
  let keyListeners = listeners.get(key);
  if (!keyListeners) {
    keyListeners = new Set();
    listeners.set(key, keyListeners);
  }
  keyListeners.add(callback);

  const onStorage = (e: StorageEvent) => {
    if (e.key === key || e.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    keyListeners?.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function notify(key: string) {
  const keyListeners = listeners.get(key);
  if (keyListeners) {
    keyListeners.forEach((cb) => cb());
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (updater: T | ((prev: T) => T)) => void] {
  const getSnapshot = useCallback((): T => {
    try {
      const raw = window.localStorage.getItem(key);
      const cached = snapshotCache.get(key);
      if (cached && cached.raw === raw) {
        return cached.parsed as T;
      }
      const parsed = raw !== null ? (JSON.parse(raw) as T) : initialValue;
      snapshotCache.set(key, { raw, parsed });
      return parsed;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const getServerSnapshot = useCallback((): T => initialValue, [initialValue]);

  const value = useSyncExternalStore(
    useCallback((cb) => subscribe(key, cb), [key]),
    getSnapshot,
    getServerSnapshot
  );

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const current = getSnapshot();
      const nextValue =
        typeof updater === "function"
          ? (updater as (prev: T) => T)(current)
          : updater;
      try {
        const raw = JSON.stringify(nextValue);
        window.localStorage.setItem(key, raw);
        snapshotCache.set(key, { raw, parsed: nextValue });
      } catch {
        // Ignore storage quota errors
      }
      notify(key);
    },
    [key, getSnapshot]
  );

  return [value, setValue];
}
