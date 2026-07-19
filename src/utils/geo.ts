export interface LatLng {
  lat: number;
  lng: number;
}

const R_KM = 6371;

export function haversineKm(a: LatLng, b: LatLng): number {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R_KM * Math.asin(Math.sqrt(h));
}

/**
 * Greedy nearest-neighbor ordering (not optimal TSP, but fast and good enough
 * for a handful of brewery stops). Optionally starts from `origin`.
 */
export function nearestNeighborOrder<T extends LatLng>(stops: T[], origin?: LatLng): T[] {
  if (stops.length <= 1) return [...stops];

  const remaining = [...stops];
  const ordered: T[] = [];
  let current: LatLng = origin ?? remaining.shift()!;

  if (origin === undefined) {
    ordered.push(current as T);
  }

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d = haversineKm(current, remaining[i]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    const [next] = remaining.splice(bestIdx, 1);
    ordered.push(next);
    current = next;
  }

  return ordered;
}

export function totalRouteKm(points: LatLng[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += haversineKm(points[i - 1], points[i]);
  }
  return total;
}
