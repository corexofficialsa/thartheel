// One date style across the app, always in the academy's time zone so the
// server (UTC on Vercel) and browsers agree. Plain calendar dates
// ("2026-09-27", e.g. ledger entries) are shown as-is, never shifted.
const TZ = "Asia/Riyadh";
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TZ });
const dateUtcFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const dateTimeFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: TZ,
});

export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return "—";
  if (typeof value === "string" && DATE_ONLY.test(value)) return dateUtcFmt.format(new Date(`${value}T00:00:00Z`));
  return dateFmt.format(new Date(value));
}

const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: TZ });

/** Time of day in academy time, e.g. "7:35 pm". */
export function formatTime(value: string | Date | null | undefined): string {
  if (!value) return "—";
  return timeFmt.format(new Date(value));
}

/** Today's calendar date in academy time, "2026-12-30". */
export function riyadhToday(): string {
  return isoToRiyadhInput(new Date().toISOString()).slice(0, 10);
}

export function formatDateTime(value: string | Date | null | undefined): string {
  if (!value) return "—";
  return dateTimeFmt.format(new Date(value));
}

// Date-and-time pickers (<input type="datetime-local">) give a time with no
// time zone, e.g. "2026-12-30T19:35". It is always academy time (Riyadh,
// UTC+3, no daylight saving), whatever the server's or teacher's own zone.
const LOCAL_INPUT = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
const RIYADH_OFFSET_HOURS = 3;

/** "2026-12-30T19:35" (Riyadh) → ISO UTC string, or null if not valid. */
export function riyadhInputToIso(value: string): string | null {
  const m = LOCAL_INPUT.exec(value.trim());
  if (!m) return null;
  const [, y, mo, d, h, mi] = m.map(Number);
  if (h > 23 || mi > 59) return null;
  const date = new Date(Date.UTC(y, mo - 1, d, h - RIYADH_OFFSET_HOURS, mi));
  // Reject impossible dates such as 30 February instead of rolling them over.
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return date.toISOString();
}

/** ISO string → "2026-12-30T19:35" in Riyadh time, for a datetime-local input. */
export function isoToRiyadhInput(iso: string): string {
  const shifted = new Date(new Date(iso).getTime() + RIYADH_OFFSET_HOURS * 3600_000);
  return shifted.toISOString().slice(0, 16);
}
