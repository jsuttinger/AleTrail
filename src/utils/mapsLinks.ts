import type { Brewery } from "../types/brewery";
import type { LatLng } from "./geo";

interface RouteStop extends LatLng {
  name: string;
}

/** Google Maps supports documented multi-stop directions via the dir/ API. */
export function googleMapsRouteUrl(stops: RouteStop[], origin?: LatLng): string {
  const pts = origin ? [origin, ...stops] : stops;
  if (pts.length === 0) return "";
  if (pts.length < 2) {
    const only = pts[0];
    return `https://www.google.com/maps/search/?api=1&query=${only.lat},${only.lng}`;
  }
  const first = pts[0];
  const last = pts[pts.length - 1];
  const waypoints = pts.slice(1, -1).map((p) => `${p.lat},${p.lng}`);

  const params = new URLSearchParams({
    api: "1",
    origin: `${first.lat},${first.lng}`,
    destination: `${last.lat},${last.lng}`,
    travelmode: "driving",
  });
  if (waypoints.length > 0) params.set("waypoints", waypoints.join("|"));

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Apple Maps' public URL scheme officially supports a single saddr/daddr pair.
 * Chaining destinations with repeated "to:" segments is an undocumented but
 * widely-used trick that the Maps app on iOS accepts for multi-stop routes.
 */
export function appleMapsRouteUrl(stops: RouteStop[], origin?: LatLng): string {
  const pts = origin ? [origin, ...stops] : stops;
  if (pts.length === 0) return "";
  if (pts.length < 2) {
    const only = pts[0];
    return `https://maps.apple.com/?q=${only.lat},${only.lng}`;
  }

  const [first, ...rest] = pts;
  const daddr = rest.map((p) => `${p.lat},${p.lng}`).join("+to:");
  const params = new URLSearchParams({
    saddr: `${first.lat},${first.lng}`,
    dirflg: "d",
  });
  return `https://maps.apple.com/?${params.toString()}&daddr=${encodeURIComponent(daddr)}`;
}

export function toRouteStop(b: Brewery): RouteStop {
  return { name: b.name, lat: b.lat, lng: b.lng };
}
