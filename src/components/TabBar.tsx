import { NavLink } from "react-router-dom";
import "./TabBar.css";

const tabs = [
  { to: "/", label: "Breweries", icon: BeerIcon, end: true },
  { to: "/map", label: "Map", icon: MapIcon, end: false },
  { to: "/passport", label: "Passport", icon: StampIcon, end: false },
  { to: "/route", label: "Route", icon: RouteIcon, end: false },
];

export default function TabBar() {
  return (
    <nav className="tab-bar" aria-label="Primary">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => "tab-item" + (isActive ? " active" : "")}
        >
          <Icon />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

function BeerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 9h9v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z" />
      <path d="M6 9V6h9v3" />
      <path d="M15 10c2-1 3.5.5 3 2.5s-2 2-3 1.5" />
      <path d="M6 13h9" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2Z" strokeLinejoin="round" />
      <path d="M9 4v14M15 6v14" />
    </svg>
  );
}

function StampIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="16" height="16" rx="3" strokeDasharray="3 2.5" />
      <path d="m8.5 12.5 2.2 2.2 4.8-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="M8 6h6a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H10a3 3 0 0 0-3 3v0a3 3 0 0 0 3 3h6" strokeDasharray="2.5 2.5" />
    </svg>
  );
}
