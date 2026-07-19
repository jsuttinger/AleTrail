import { useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { breweries } from "../data/breweries";
import { useAppState } from "../hooks/AppState";
import { breweryIcon } from "../components/BreweryMarkerIcon";
import FitBounds from "../components/FitBounds";
import RouteLine from "../components/RouteLine";
import { nearestNeighborOrder, totalRouteKm, type LatLng } from "../utils/geo";
import { googleMapsRouteUrl, appleMapsRouteUrl, toRouteStop } from "../utils/mapsLinks";
import "./RoutePage.css";

export default function RoutePage() {
  const { routeStopIds, toggleRouteStop, clearRoute } = useAppState();
  const [order, setOrder] = useState<string[] | null>(null);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LatLng | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  const selected = useMemo(
    () => breweries.filter((b) => routeStopIds.has(b.id)),
    [routeStopIds],
  );

  const orderedSelected = useMemo(() => {
    if (!order) return selected;
    const byId = new Map(selected.map((b) => [b.id, b]));
    const ordered = order.map((id) => byId.get(id)).filter((b): b is (typeof selected)[number] => !!b);
    const missing = selected.filter((b) => !order.includes(b.id));
    return [...ordered, ...missing];
  }, [selected, order]);

  const stopIdsKey = orderedSelected.map((b) => b.id).join(",");
  const linePoints = useMemo<LatLng[]>(() => {
    const pts = orderedSelected.map((b) => ({ lat: b.lat, lng: b.lng }));
    return useCurrentLocation && currentLocation ? [currentLocation, ...pts] : pts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stopIdsKey, useCurrentLocation, currentLocation]);

  const distanceMi = totalRouteKm(linePoints) * 0.621371;
  const mapPoints = useMemo<[number, number][]>(
    () => linePoints.map((p) => [p.lat, p.lng] as [number, number]),
    [linePoints],
  );

  function move(idx: number, dir: -1 | 1) {
    const base = orderedSelected.map((b) => b.id);
    const target = idx + dir;
    if (target < 0 || target >= base.length) return;
    [base[idx], base[target]] = [base[target], base[idx]];
    setOrder(base);
  }

  function optimize() {
    const origin = useCurrentLocation && currentLocation ? currentLocation : undefined;
    const withLatLng = orderedSelected.map((b) => ({ ...b, lat: b.lat, lng: b.lng }));
    const result = nearestNeighborOrder(withLatLng, origin);
    setOrder(result.map((b) => b.id));
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocationError("Location isn't available on this device/browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCurrentLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setUseCurrentLocation(true);
        setLocationError(null);
      },
      () => setLocationError("Couldn't get your location. Check location permissions."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  const routeStops = orderedSelected.map(toRouteStop);
  const origin = useCurrentLocation && currentLocation ? currentLocation : undefined;
  const googleUrl = googleMapsRouteUrl(routeStops, origin);
  const appleUrl = appleMapsRouteUrl(routeStops, origin);

  return (
    <div className="page route-page">
      <div className="page-header">
        <div>
          <h1>Route Planner</h1>
          <p className="page-subtitle">
            {selected.length} stop{selected.length === 1 ? "" : "s"} selected
          </p>
        </div>
        {selected.length > 0 && (
          <button className="link-button" onClick={() => { clearRoute(); setOrder(null); }}>
            Clear
          </button>
        )}
      </div>

      {selected.length === 0 ? (
        <p className="empty-state">
          No stops yet. Add breweries to your route from the list or map (tap a brewery, then
          “Add to route”), or pick from the list below.
        </p>
      ) : (
        <>
          <div className="route-map-wrap">
            <MapContainer center={[39.9834, -83.0018]} zoom={12} className="leaflet-container">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <FitBounds points={mapPoints} />
              <RouteLine stops={linePoints} />
              {orderedSelected.map((b, i) => (
                <Marker key={b.id} position={[b.lat, b.lng]} icon={breweryIcon(false)}>
                  <Popup>
                    Stop {useCurrentLocation ? i + 2 : i + 1}: {b.name}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          <p className="route-distance">≈ {distanceMi.toFixed(1)} mi straight-line total*</p>

          <div className="route-location-row">
            <button className="chip-button" onClick={requestLocation}>
              {useCurrentLocation ? "📍 Starting from your location" : "Start from my location"}
            </button>
            {useCurrentLocation && (
              <button className="chip-button ghost" onClick={() => setUseCurrentLocation(false)}>
                Remove
              </button>
            )}
            <button className="chip-button" onClick={optimize}>
              Optimize order
            </button>
          </div>
          {locationError && <p className="route-error">{locationError}</p>}

          <ol className="route-stop-list">
            {orderedSelected.map((b, i) => (
              <li key={b.id}>
                <span className="route-stop-num">{i + 1}</span>
                <span className="route-stop-name">{b.name}</span>
                <div className="route-stop-controls">
                  <button disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">
                    ↑
                  </button>
                  <button
                    disabled={i === orderedSelected.length - 1}
                    onClick={() => move(i, 1)}
                    aria-label="Move down"
                  >
                    ↓
                  </button>
                  <button className="remove" onClick={() => toggleRouteStop(b.id)} aria-label="Remove stop">
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ol>

          <div className="route-nav-actions">
            <a className="nav-button google" href={googleUrl} target="_blank" rel="noreferrer">
              Drive with Google Maps
            </a>
            <a className="nav-button apple" href={appleUrl} target="_blank" rel="noreferrer">
              Drive with Apple Maps
            </a>
          </div>
          <p className="route-note">
            *Straight-line estimate for planning only. Turn-by-turn driving directions open in
            Google or Apple Maps.
          </p>
        </>
      )}

      {selected.length < breweries.length && (
        <section className="detail-section">
          <h2>Add more stops</h2>
          {breweries
            .filter((b) => !routeStopIds.has(b.id))
            .map((b) => (
              <button key={b.id} className="add-stop-row" onClick={() => toggleRouteStop(b.id)}>
                <span>{b.name}</span>
                <span className="add-stop-plus">+</span>
              </button>
            ))}
        </section>
      )}
    </div>
  );
}
