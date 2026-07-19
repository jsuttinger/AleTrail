import { Link } from "react-router-dom";
import { breweries } from "../data/breweries";
import { useAppState } from "../hooks/AppState";
import StampBadge from "../components/StampBadge";
import "./PassportPage.css";

export default function PassportPage() {
  const { isStamped, toggleStamp, stampDates } = useAppState();
  const stampedCount = breweries.filter((b) => isStamped(b.id)).length;
  const pct = Math.round((stampedCount / breweries.length) * 100);
  const complete = stampedCount === breweries.length;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Passport</h1>
          <p className="page-subtitle">
            {stampedCount} of {breweries.length} breweries stamped
          </p>
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      {complete && (
        <p className="passport-complete">🎉 You've completed the Columbus Ale Trail!</p>
      )}

      <div className="stamp-grid">
        {breweries.map((b) => {
          const stamped = isStamped(b.id);
          const date = stampDates[b.id];
          return (
            <div key={b.id} className={"stamp-card" + (stamped ? " stamped" : "")}>
              <Link to={`/brewery/${b.id}`} className="stamp-card-link">
                <div className="stamp-visual">
                  {stamped ? <StampBadge size={40} /> : <div className="stamp-outline" />}
                </div>
                <span className="stamp-name">{b.name}</span>
                {stamped && date && (
                  <span className="stamp-date-small">{new Date(date).toLocaleDateString()}</span>
                )}
              </Link>
              <button
                className="stamp-toggle"
                onClick={() => toggleStamp(b.id)}
                aria-label={stamped ? `Remove stamp for ${b.name}` : `Stamp ${b.name}`}
              >
                {stamped ? "Unstamp" : "Stamp"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
