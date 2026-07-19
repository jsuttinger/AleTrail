import { useEffect, useState } from "react";
import { Polyline } from "react-leaflet";
import type { LatLng } from "../utils/geo";

/**
 * Draws the drivable route between ordered stops using the public OSRM demo
 * server. Falls back to a straight dashed line between stops if the request
 * fails (offline, demo server unavailable/rate-limited, etc) so the map
 * still shows something useful.
 */
export default function RouteLine({ stops }: { stops: LatLng[] }) {
  const [line, setLine] = useState<[number, number][] | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    setLine(null);
    setUsedFallback(false);
    if (stops.length < 2) return;

    const controller = new AbortController();
    const coords = stops.map((s) => `${s.lng},${s.lat}`).join(";");
    const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`OSRM ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const geometry = data?.routes?.[0]?.geometry?.coordinates as [number, number][] | undefined;
        if (!geometry) throw new Error("No route geometry");
        setLine(geometry.map(([lng, lat]) => [lat, lng]));
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.warn("OSRM routing unavailable, falling back to straight line:", err);
        setUsedFallback(true);
        setLine(stops.map((s) => [s.lat, s.lng]));
      });

    return () => controller.abort();
  }, [stops]);

  if (!line) return null;

  return (
    <Polyline
      positions={line}
      pathOptions={{
        color: "#d4870f",
        weight: 4,
        opacity: 0.85,
        dashArray: usedFallback ? "8 6" : undefined,
      }}
    />
  );
}
