import { Link } from "react-router-dom";
import type { Brewery } from "../types/brewery";
import { getOpenStatus } from "../utils/hours";
import { useAppState } from "../hooks/AppState";
import StampBadge from "./StampBadge";
import "./BreweryCard.css";

export default function BreweryCard({ brewery }: { brewery: Brewery }) {
  const { isStamped } = useAppState();
  const status = getOpenStatus(brewery.hours);
  const stamped = isStamped(brewery.id);

  return (
    <Link to={`/brewery/${brewery.id}`} className={"brewery-card" + (stamped ? " stamped" : "")}>
      <div className="brewery-card-main">
        <div className="brewery-card-title">
          <h3>{brewery.name}</h3>
          {stamped && <StampBadge size={22} />}
        </div>
        <p className="brewery-card-address">
          {brewery.neighborhood ? `${brewery.neighborhood} · ` : ""}
          {brewery.address}
        </p>
        <p className={"brewery-card-status" + (status.isOpen ? " open" : "")}>
          {status.isOpen ? `Open now · closes ${status.closesLabel}` : `Closed now · ${status.today}`}
        </p>
      </div>
      <span className="brewery-card-chevron" aria-hidden>
        ›
      </span>
    </Link>
  );
}
