import { useCallback, useEffect, useState } from "react";

function readSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

/** Persists a Set<string> to localStorage under `key`, kept in sync across tabs. */
export function useLocalStorageSet(key: string) {
  const [set, setSet] = useState<Set<string>>(() => readSet(key));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify([...set]));
  }, [key, set]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setSet(readSet(key));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  const has = useCallback((id: string) => set.has(id), [set]);

  const toggle = useCallback((id: string) => {
    setSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const add = useCallback((id: string) => {
    setSet((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);

  const remove = useCallback((id: string) => {
    setSet((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const clear = useCallback(() => setSet(new Set()), []);

  return { set, has, toggle, add, remove, clear };
}
