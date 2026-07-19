import { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { breweries } from "../data/breweries";
import { breweryIcon } from "../components/BreweryMarkerIcon";
import FitBounds from "../components/FitBounds";
import { useAppState } from "../hooks/AppState";
import "./MapPage.css";

export default function MapPage() {
  const navigate = useNavigate();
  const { isStamped, toggleStamp } = useAppState();

  const points = useMemo<[number, number][]>(
    () => breweries.map((b) => [b.lat, b.lng]),
    [],
  );

  return (
    <div className="map-page">
      <MapContainer center={[39.9834, -83.0018]} zoom={12} className="leaflet-container">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds points={points} />
        {breweries.map((b) => {
          const stamped = isStamped(b.id);
          return (
            <Marker key={b.id} position={[b.lat, b.lng]} icon={breweryIcon(stamped)}>
              <Popup>
                <div className="map-popup">
                  <strong>{b.name}</strong>
                  <p>{b.address}</p>
                  <div className="map-popup-actions">
                    <button onClick={() => navigate(`/brewery/${b.id}`)}>Details</button>
                    <button onClick={() => toggleStamp(b.id)}>
                      {stamped ? "Unstamp" : "Stamp"}
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
