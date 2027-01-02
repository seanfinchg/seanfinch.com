const MONTH_MAP: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
  // Semesters, for student roles: roughly when each one starts.
  spr: 0,
  sum: 4,
  fal: 8,
  win: 0,
};

/** Parse "Month YYYY" or "Season YYYY" (e.g. "June 2026", "Fall 2025") to the 1st of that month. */
const parseMonthYear = (s: string): Date => {
  const parts = s.trim().split(/\s+/);
  const monthToken = parts[0]?.toLowerCase().slice(0, 3) ?? "";
  const month = MONTH_MAP[monthToken] ?? 0;
  const year = parts[1] ? parseInt(parts[1], 10) : NaN;
  return new Date(year, month, 1);
};

/** Split a date range on any dash variant: hyphen, en-dash, or em-dash. */
const splitRange = (dateRange: string): string[] => dateRange.split(/\s*[–—-]\s*/);

/**
 * Parsed start/end for a role's date range. `end` is the last day of the end
 * month (or `now` for an ongoing "Present" role). Returns null if unparseable.
 */
const parseRange = (dateRange: string, now: Date): { start: Date; end: Date } | null => {
  const parts = splitRange(dateRange);
  const startStr = parts[0];
  const endStr = parts[1];
  if (startStr === undefined || endStr === undefined) return null;
  const start = parseMonthYear(startStr);
  const isPresent = endStr.trim().toLowerCase() === "present";
  const endBase = isPresent ? now : parseMonthYear(endStr);
  const end = new Date(endBase.getFullYear(), endBase.getMonth() + 1, 0);
  return { start, end };
};

/** True if `now` (defaults to the current date) falls within the role's range. */
export const isCurrentlyActive = (dateRange: string, now: Date = new Date()): boolean => {
  const parsed = parseRange(dateRange, now);
  if (!parsed) return false;
  return now >= parsed.start && now <= parsed.end;
};

/** "July 2027 – Present" → "2027-07", for dated lists. */
export const startMonth = (dateRange: string): string => {
  const start = parseMonthYear(splitRange(dateRange)[0] ?? "");
  if (Number.isNaN(start.getTime())) return "";
  return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}`;
};
