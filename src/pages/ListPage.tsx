import { useMemo, useState } from "react";
import { breweries } from "../data/breweries";
import BreweryCard from "../components/BreweryCard";
import DataSourceBanner from "../components/DataSourceBanner";
import { useAppState } from "../hooks/AppState";
import "./ListPage.css";

export default function ListPage() {
  const [query, setQuery] = useState("");
  const { isStamped } = useAppState();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return breweries;
    return breweries.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.neighborhood?.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q),
    );
  }, [query]);

  const stampedCount = breweries.filter((b) => isStamped(b.id)).length;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Columbus Ale Trail</h1>
          <p className="page-subtitle">
            {breweries.length} breweries · {stampedCount} stamped
          </p>
        </div>
      </div>

      <DataSourceBanner />

      <input
        className="search-input"
        type="search"
        inputMode="search"
        placeholder="Search breweries or neighborhoods"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="empty-state">No breweries match “{query}”.</p>
      ) : (
        <div>
          {filtered.map((b) => (
            <BreweryCard key={b.id} brewery={b} />
          ))}
        </div>
      )}
    </div>
  );
}
