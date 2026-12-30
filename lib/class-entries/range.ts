import { formatDate, riyadhInputToIso, riyadhToday } from "@/lib/format-date";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export type EntryRange = { from: string; to: string; fromIso: string; toIso: string; label: string };

// ?from=2026-12-01&to=2026-12-30 (academy calendar days, both included).
// Defaults to the current month so far.
export function resolveEntryRange(params: { from?: string; to?: string }): EntryRange {
  const today = riyadhToday();
  let from = params.from && DAY.test(params.from) ? params.from : `${today.slice(0, 7)}-01`;
  let to = params.to && DAY.test(params.to) ? params.to : today;
  if (from > to) [from, to] = [to, from];

  const fromIso = riyadhInputToIso(`${from}T00:00`) ?? new Date(0).toISOString();
  const toStart = riyadhInputToIso(`${to}T00:00`);
  const toIso = toStart ? new Date(new Date(toStart).getTime() + 86_400_000).toISOString() : new Date().toISOString();
  const label = from === to ? formatDate(from) : `${formatDate(from)} – ${formatDate(to)}`;
  return { from, to, fromIso, toIso, label };
}
