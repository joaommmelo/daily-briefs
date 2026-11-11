/** UTC calendar-date helpers for ISO "YYYY-MM-DD" strings. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY_MS = 86400000;

function toUtc(iso) {
  return Date.parse(`${iso}T00:00:00Z`);
}

export function isIsoDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(toUtc(value)).toISOString().slice(0, 10) === value;
}

export function daysBetween(fromIso, toIso) {
  return Math.round((toUtc(toIso) - toUtc(fromIso)) / DAY_MS);
}

/** "2026-11-12" → { day: 12, month: "Nov", year: 2026, weekday: "Thursday" } */
export function dateParts(iso) {
  const date = new Date(toUtc(iso));
  return { day: date.getUTCDate(), month: MONTHS[date.getUTCMonth()], year: date.getUTCFullYear(), weekday: WEEKDAYS[date.getUTCDay()] };
}

/** "2026-11-12" → "Thu 12 Nov" */
export function shortDate(iso) {
  const parts = dateParts(iso);
  return `${parts.weekday.slice(0, 3)} ${parts.day} ${parts.month}`;
}

/** "2026-11-12" → "12 Nov" */
export function dayLabel(iso) {
  const parts = dateParts(iso);
  return `${parts.day} ${parts.month}`;
}
