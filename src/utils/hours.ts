import type { WeekHours } from "../types/brewery";

export const DAY_ORDER: (keyof WeekHours)[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export const DAY_LABEL: Record<keyof WeekHours, string> = {
  sun: "Sunday",
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
};

const TIME_RANGE = /^(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i;

function toMinutes(hour: number, minute: number, meridiem: string): number {
  let h = hour % 12;
  if (meridiem.toUpperCase() === "PM") h += 12;
  return h * 60 + minute;
}

export interface OpenStatus {
  isOpen: boolean;
  today: string;
  closesLabel?: string;
}

/** Best-effort parse of today's hours string to determine open/closed, for display only. */
export function getOpenStatus(hours: WeekHours, now: Date = new Date()): OpenStatus {
  const dayKey = DAY_ORDER[now.getDay()];
  const today = hours[dayKey];

  if (!today || /closed/i.test(today)) {
    return { isOpen: false, today: today ?? "Closed" };
  }

  const match = today.match(TIME_RANGE);
  if (!match) {
    return { isOpen: false, today };
  }

  const [, oh, om, oMer, ch, cm, cMer] = match;
  const openMin = toMinutes(Number(oh), Number(om), oMer);
  let closeMin = toMinutes(Number(ch), Number(cm), cMer);
  if (closeMin <= openMin) closeMin += 24 * 60;

  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isOpen = nowMin >= openMin && nowMin < closeMin;

  return { isOpen, today, closesLabel: `${ch}:${cm} ${cMer.toUpperCase()}` };
}
