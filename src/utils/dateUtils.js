// ─── Pure date utility functions ───────────────────────────────────────────
// No side-effects. Easy to import and unit-test independently.

export const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const DAYS_SHORT = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

/** Convert {y,m,d} object → Unix timestamp (ms). Returns null for falsy input. */
export const toTs = (d) => (d ? new Date(d.y, d.m, d.d).getTime() : null);

/** True when two date objects represent the same calendar day. */
export const sameDay = (a, b) =>
  Boolean(a && b && a.y === b.y && a.m === b.m && a.d === b.d);

/** Factory for date objects. */
export const mkDate = (y, m, d) => ({ y, m, d });

/** Add n days (positive or negative) to a date object. */
export const addDays = ({ y, m, d }, n) => {
  const dt = new Date(y, m, d + n);
  return mkDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
};

/** Number of days in the given month. */
export const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();

/**
 * Day-of-week index for the 1st, Monday-anchored (Mon=0 … Sun=6).
 * Used to calculate blank prefix cells in the grid.
 */
export const firstDayOfMonth = (y, m) => {
  const dow = new Date(y, m, 1).getDay();
  return dow === 0 ? 6 : dow - 1;
};

/** Format a date object as "14 April". */
export const fmtDate = (d) => `${d.d} ${MONTHS[d.m]}`;
