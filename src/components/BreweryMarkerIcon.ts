import L from "leaflet";

export function breweryIcon(stamped: boolean) {
  const color = stamped ? "#2e7d4f" : "#d4870f";
  return L.divIcon({
    className: "brewery-pin",
    html: `<svg width="30" height="38" viewBox="0 0 30 38" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 0C6.7 0 0 6.6 0 14.8 0 25.9 15 38 15 38s15-12.1 15-23.2C30 6.6 23.3 0 15 0Z" fill="${color}"/>
      <circle cx="15" cy="14.5" r="6.2" fill="white"/>
    </svg>`,
    iconSize: [30, 38],
    iconAnchor: [15, 38],
    popupAnchor: [0, -34],
  });
}
