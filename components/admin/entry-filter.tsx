import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { EntryRange } from "@/lib/class-entries/range";

// A plain GET form, so the filtered view has its own link and prints as shown.
export function EntryFilter({
  range,
  people,
  personLabel,
  personId,
}: {
  range: EntryRange;
  people?: { id: string; name: string }[];
  personLabel?: string;
  personId?: string;
}) {
  return (
    <form method="get" className="flex flex-wrap items-end gap-3 print:hidden">
      {people && (
        <div className="grid gap-1.5">
          <Label htmlFor="entry-person">{personLabel}</Label>
          <select
            id="entry-person"
            name="person"
            defaultValue={personId ?? ""}
            className="h-9 min-w-48 rounded-lg border border-input bg-card px-3 text-sm"
          >
            <option value="">Everyone</option>
            {people.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="grid gap-1.5">
        <Label htmlFor="entry-from">From</Label>
        <Input id="entry-from" type="date" name="from" defaultValue={range.from} className="w-40" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="entry-to">To</Label>
        <Input id="entry-to" type="date" name="to" defaultValue={range.to} className="w-40" />
      </div>
      <Button type="submit" variant="outline">
        Show
      </Button>
    </form>
  );
}
