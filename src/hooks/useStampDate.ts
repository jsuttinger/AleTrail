import { useCallback, useEffect, useState } from "react";

const KEY = "aletrail.stampDates";

function read(): Record<string, string> {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Records the date each brewery id was stamped, keyed by brewery id -> ISO date string. */
export function useStampDates() {
  const [dates, setDates] = useState<Record<string, string>>(() => read());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(dates));
  }, [dates]);

  const setStampedNow = useCallback((id: string) => {
    setDates((prev) => ({ ...prev, [id]: new Date().toISOString() }));
  }, []);

  const clearStamp = useCallback((id: string) => {
    setDates((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  return { dates, setStampedNow, clearStamp };
}
