export interface DayHours {
  /** Human-readable hours for the day, e.g. "11:00 AM – 10:00 PM", or "Closed". */
  label: string;
}

export type WeekHours = Record<
  "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun",
  string
>;

export interface Brewery {
  id: string;
  name: string;
  website: string;
  address: string;
  neighborhood?: string;
  phone?: string;
  description?: string;
  lat: number;
  lng: number;
  hours: WeekHours;
}
