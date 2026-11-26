const DAY_MS = 24 * 60 * 60 * 1000;

export function daysSince(fromDate, toDate) {
  return Math.round((Date.parse(toDate) - Date.parse(fromDate)) / DAY_MS);
}
