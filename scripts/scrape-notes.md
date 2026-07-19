# Regenerating brewery data from cbusaletrail.com

`src/data/breweries.ts` currently contains placeholder data (see the comment
at the top of that file). To replace it with real data:

1. From a session/environment that has network access to `cbusaletrail.com`,
   fetch the brewery directory page(s) and any individual brewery pages.
2. For each brewery, collect: name, website, street address, neighborhood
   (if listed), phone (if listed), a short description, and hours for each
   day of the week.
3. Geocode each address to a `lat`/`lng` pair (any geocoding API/service —
   there's no dependency on a specific one baked into the app).
4. Populate `Brewery` objects matching the shape in `src/types/brewery.ts`
   and replace the contents of the `breweries` array in
   `src/data/breweries.ts`. Delete the placeholder-data comment block once
   the data is real.
5. No other code changes should be needed — list, map, passport, and route
   pages all read from this one array.
