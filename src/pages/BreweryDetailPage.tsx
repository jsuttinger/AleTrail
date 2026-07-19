import { Link, useNavigate, useParams } from "react-router-dom";
import { breweries } from "../data/breweries";
import { DAY_LABEL, DAY_ORDER, getOpenStatus } from "../utils/hours";
import { useAppState } from "../hooks/AppState";
import StampBadge from "../components/StampBadge";
import "./BreweryDetailPage.css";

export default function BreweryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const brewery = breweries.find((b) => b.id === id);
  const { isStamped, toggleStamp, stampDates, isInRoute, toggleRouteStop } = useAppState();

  if (!brewery) {
    return (
      <div className="page">
        <p className="empty-state">Brewery not found.</p>
        <Link to="/">← Back to list</Link>
      </div>
    );
  }

  const status = getOpenStatus(brewery.hours);
  const stamped = isStamped(brewery.id);
  const inRoute = isInRoute(brewery.id);
  const stampDate = stampDates[brewery.id];
  const mapsQuery = encodeURIComponent(brewery.address);

  return (
    <div className="page">
      <button className="back-link" onClick={() => navigate(-1)}>
        ‹ Back
      </button>

      <div className="detail-header">
        <h1>{brewery.name}</h1>
        {brewery.neighborhood && <p className="page-subtitle">{brewery.neighborhood}</p>}
      </div>

      {brewery.description && <p className="detail-description">{brewery.description}</p>}

      <div className="detail-actions">
        <button
          className={"action-button" + (stamped ? " stamped" : "")}
          onClick={() => toggleStamp(brewery.id)}
        >
          <StampBadge size={20} />
          {stamped ? "Stamped" : "Stamp this brewery"}
        </button>
        <button
          className={"action-button" + (inRoute ? " active" : "")}
          onClick={() => toggleRouteStop(brewery.id)}
        >
          {inRoute ? "Remove from route" : "Add to route"}
        </button>
      </div>
      {stamped && stampDate && (
        <p className="stamp-date">Visited {new Date(stampDate).toLocaleDateString()}</p>
      )}

      <section className="detail-section">
        <h2>Info</h2>
        <a className="detail-row" href={`https://maps.apple.com/?q=${mapsQuery}`} target="_blank" rel="noreferrer">
          <span className="detail-row-label">Address</span>
          <span>{brewery.address}</span>
        </a>
        {brewery.website && (
          <a className="detail-row" href={brewery.website} target="_blank" rel="noreferrer">
            <span className="detail-row-label">Website</span>
            <span>{brewery.website.replace(/^https?:\/\//, "")}</span>
          </a>
        )}
        {brewery.phone && (
          <a className="detail-row" href={`tel:${brewery.phone}`}>
            <span className="detail-row-label">Phone</span>
            <span>{brewery.phone}</span>
          </a>
        )}
      </section>

      <section className="detail-section">
        <h2>Hours</h2>
        <table className="hours-table">
          <tbody>
            {DAY_ORDER.map((day) => {
              const isToday = new Date().getDay() === DAY_ORDER.indexOf(day);
              return (
                <tr key={day} className={isToday ? "today" : ""}>
                  <td>{DAY_LABEL[day]}</td>
                  <td>{brewery.hours[day]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className={"open-status" + (status.isOpen ? " open" : "")}>
          {status.isOpen ? `Open now · closes ${status.closesLabel}` : "Closed now"}
        </p>
      </section>
    </div>
  );
}
