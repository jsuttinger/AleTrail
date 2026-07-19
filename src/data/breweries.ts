import type { Brewery } from "../types/brewery";

/**
 * SAMPLE / PLACEHOLDER DATA
 * -------------------------
 * cbusaletrail.com could not be reached from the session that built this
 * app (outbound access to that host was blocked by network policy), so
 * this file was NOT scraped from the live site. It contains a handful of
 * real, well-known Columbus, OH breweries from general knowledge so the
 * app is fully demoable end-to-end, but addresses, coordinates, hours,
 * and descriptions here are approximate and MUST be verified/replaced
 * with the official cbusaletrail.com data in a follow-up session that
 * has network access to that site. See scripts/scrape-notes.md.
 */
export const breweries: Brewery[] = [
  {
    id: "land-grant",
    name: "Land-Grant Brewing Company",
    website: "https://landgrantbrewing.com",
    address: "424 W Town St, Columbus, OH 43215",
    neighborhood: "Franklinton",
    lat: 39.9625,
    lng: -83.0146,
    description:
      "Franklinton taproom and production brewery known for its Rally Drinking Team lager and rotating IPAs.",
    hours: {
      mon: "Closed",
      tue: "4:00 PM – 10:00 PM",
      wed: "4:00 PM – 10:00 PM",
      thu: "4:00 PM – 10:00 PM",
      fri: "2:00 PM – 12:00 AM",
      sat: "12:00 PM – 12:00 AM",
      sun: "12:00 PM – 8:00 PM",
    },
  },
  {
    id: "seventh-son",
    name: "Seventh Son Brewing Co.",
    website: "https://seventhsonbrewing.com",
    address: "1101 N 4th St, Columbus, OH 43201",
    neighborhood: "Italian Village",
    lat: 39.9754,
    lng: -82.9959,
    description:
      "Italian Village staple with a rotating tap list and a large patio, a short walk from the Short North.",
    hours: {
      mon: "Closed",
      tue: "4:00 PM – 10:00 PM",
      wed: "4:00 PM – 10:00 PM",
      thu: "4:00 PM – 10:00 PM",
      fri: "3:00 PM – 11:00 PM",
      sat: "12:00 PM – 11:00 PM",
      sun: "12:00 PM – 8:00 PM",
    },
  },
  {
    id: "wolfs-ridge",
    name: "Wolf's Ridge Brewing",
    website: "https://wolfsridgebrewing.com",
    address: "215 N 4th St, Columbus, OH 43215",
    neighborhood: "Downtown",
    lat: 39.9625,
    lng: -82.9989,
    description:
      "Downtown brewery and scratch kitchen pairing award-winning beers with a full food menu.",
    hours: {
      mon: "Closed",
      tue: "11:00 AM – 9:00 PM",
      wed: "11:00 AM – 9:00 PM",
      thu: "11:00 AM – 9:00 PM",
      fri: "11:00 AM – 11:00 PM",
      sat: "11:00 AM – 11:00 PM",
      sun: "11:00 AM – 8:00 PM",
    },
  },
  {
    id: "actual-brewing",
    name: "Actual Brewing Company",
    website: "https://www.actualbrewing.com",
    address: "8 E 5th Ave, Columbus, OH 43201",
    neighborhood: "Weinland Park",
    lat: 39.9834,
    lng: -83.0018,
    description: "Small, experimental brewery focused on mixed-culture and barrel-aged beers.",
    hours: {
      mon: "Closed",
      tue: "Closed",
      wed: "4:00 PM – 9:00 PM",
      thu: "4:00 PM – 9:00 PM",
      fri: "4:00 PM – 10:00 PM",
      sat: "12:00 PM – 10:00 PM",
      sun: "12:00 PM – 6:00 PM",
    },
  },
  {
    id: "elevator-brewing",
    name: "Elevator Brewing Company",
    website: "https://elevatorbrewing.com",
    address: "154 E Norwich Ave, Columbus, OH 43201",
    neighborhood: "University District",
    lat: 39.9998,
    lng: -83.0038,
    description: "Long-running Columbus brand with a University District taproom near campus.",
    hours: {
      mon: "Closed",
      tue: "Closed",
      wed: "4:00 PM – 9:00 PM",
      thu: "4:00 PM – 9:00 PM",
      fri: "4:00 PM – 10:00 PM",
      sat: "2:00 PM – 10:00 PM",
      sun: "2:00 PM – 7:00 PM",
    },
  },
  {
    id: "north-high",
    name: "North High Brewing",
    website: "https://northhighbrewing.com",
    address: "4046 Indianola Ave, Columbus, OH 43214",
    neighborhood: "Clintonville",
    lat: 40.0245,
    lng: -83.0116,
    description: "Clintonville brewpub with house-brewed beer and a scratch-made food menu.",
    hours: {
      mon: "Closed",
      tue: "11:00 AM – 9:00 PM",
      wed: "11:00 AM – 9:00 PM",
      thu: "11:00 AM – 9:00 PM",
      fri: "11:00 AM – 10:00 PM",
      sat: "11:00 AM – 10:00 PM",
      sun: "11:00 AM – 8:00 PM",
    },
  },
  {
    id: "lineage-brewing",
    name: "Lineage Brewing",
    website: "https://lineagebrewing.com",
    address: "1911 Leonard Ave, Columbus, OH 43219",
    neighborhood: "Milo-Grogan",
    lat: 39.9862,
    lng: -82.9767,
    description: "Neighborhood taproom pouring a wide range of house-brewed styles.",
    hours: {
      mon: "Closed",
      tue: "Closed",
      wed: "4:00 PM – 9:00 PM",
      thu: "4:00 PM – 9:00 PM",
      fri: "4:00 PM – 10:00 PM",
      sat: "12:00 PM – 10:00 PM",
      sun: "12:00 PM – 7:00 PM",
    },
  },
];
