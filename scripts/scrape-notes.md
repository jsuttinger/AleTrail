# Regenerating brewery data from cbusaletrail.com

`src/data/breweries.ts` is populated from the official trail directory at
`cbusaletrail.com/trail`, which lists all currently participating breweries
as plain HTML (name, description, address(es), a website link, and which
days of the week each location is open — no specific times). To refresh it:

1. Fetch `https://cbusaletrail.com/trail` and parse the brewery entries out
   of the page HTML (each is a `<p>` block: bold name, description, one or
   two addresses, an `Open: ...` day list, and a website link).
2. For breweries listed with two physical addresses, keep a single entry
   using the primary address and mention the second location in the
   description — the trail counts them as one participant/one stamp.
3. Geocode each address to a `lat`/`lng` pair (this was done via OpenStreetMap
   Nominatim, one request per second with a descriptive `User-Agent`, falling
   back to the containing street/road centroid for a few addresses Nominatim
   couldn't resolve exactly).
4. Populate `Brewery` objects matching the shape in `src/types/brewery.ts`.
   Since the trail site only gives open/closed per day, set each day's hours
   string to `"Open"` or `"Closed"` (or `"See website"` for breweries whose
   page says hours vary) rather than inventing specific times.
5. No other code changes should be needed — list, map, passport, and route
   pages all read from this one array.

Re-run this periodically: trail participants, addresses, and open days
change over time and this file is not kept in sync automatically.
