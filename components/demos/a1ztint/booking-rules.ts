// Date/time rules shared by the A1Z booking picker (browser) and the A1Z booking API route (server).
import { booking } from "./data";

export const TIMEZONE = "America/Phoenix"; // Arizona: UTC-7 all year

const pad = (n: number) => String(n).padStart(2, "0");

/** Today's date in Arizona as YYYY-MM-DD. */
export function arizonaToday(now = Date.now()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE }).format(new Date(now));
}

/** YYYY-MM-DD plus n days. */
export function addDays(date: string, days: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isWeekend(date: string) {
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  return day === 0 || day === 6;
}

export const slotValue = (hour: number) => `${pad(hour)}:00`;
export const slotLabel = (hour: number) => `${hour % 12 || 12}:00 ${hour >= 12 ? "PM" : "AM"}`;
export const slotStart = (date: string, time: string) => new Date(`${date}T${time}:00-07:00`);

/** Why a date can't be booked, or null if it can. */
export function dateProblem(date: string, now = Date.now()): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(`${date}T12:00:00Z`).getTime())) return "Choose a valid date.";
  const today = arizonaToday(now);
  if (date < today) return "Choose a date in the future.";
  if (date > addDays(today, booking.maxDaysAhead)) return `Appointments can be booked up to ${booking.maxDaysAhead} days ahead.`;
  if (isWeekend(date)) return "We book appointments Monday to Friday.";
  return null;
}

/** Why a date + time can't be booked, or null if it can. */
export function slotProblem(date: string, time: string, now = Date.now()): string | null {
  const problem = dateProblem(date, now);
  if (problem) return problem;
  if (!booking.slotHours.some((hour) => slotValue(hour) === time)) return "Choose one of the available times.";
  if (slotStart(date, time).getTime() <= now) return "That time has already passed. Choose a later time.";
  return null;
}
