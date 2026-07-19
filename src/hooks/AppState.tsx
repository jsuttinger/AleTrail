import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorageSet } from "./useLocalStorageSet";
import { useStampDates } from "./useStampDate";

interface AppStateValue {
  isStamped: (id: string) => boolean;
  toggleStamp: (id: string) => void;
  stampDates: Record<string, string>;
  isInRoute: (id: string) => boolean;
  toggleRouteStop: (id: string) => void;
  routeStopIds: Set<string>;
  clearRoute: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const stamps = useLocalStorageSet("aletrail.stamped");
  const { dates, setStampedNow, clearStamp } = useStampDates();
  const route = useLocalStorageSet("aletrail.routeStops");

  const toggleStamp = (id: string) => {
    stamps.toggle(id);
    if (stamps.has(id)) clearStamp(id);
    else setStampedNow(id);
  };

  const value: AppStateValue = {
    isStamped: stamps.has,
    toggleStamp,
    stampDates: dates,
    isInRoute: route.has,
    toggleRouteStop: route.toggle,
    routeStopIds: route.set,
    clearRoute: route.clear,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
