"use client";

import { useActionToast } from "@/lib/use-action-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addFinanceRecord } from "@/app/(portal)/finance/ledger/actions";
import { FINANCE_CATEGORIES } from "@/lib/finance/journal";

export function AddRecordForm() {
  const [state, formAction, isPending] = useActionToast(addFinanceRecord, "Journal entry added.");

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-5">
      <Select name="type" required defaultValue="expense">
        <SelectTrigger className="w-full" aria-label="Debit or credit">
          <SelectValue placeholder="Debit / Credit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="income">Credit (money in)</SelectItem>
          <SelectItem value="expense">Debit (money out)</SelectItem>
        </SelectContent>
      </Select>
      <Select name="category" required>
        <SelectTrigger className="w-full" aria-label="Category">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          {FINANCE_CATEGORIES.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input name="amount" type="number" step="0.01" min="0.01" placeholder="Amount (SAR)" required />
      <Input name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} />
      <Input name="description" placeholder="Description (optional)" maxLength={500} />
      <p className="text-xs text-muted-foreground sm:col-span-5">A reference number (MQ-…) is added automatically.</p>
      {state?.error && <p className="text-sm text-destructive sm:col-span-5">{state.error}</p>}
      <div className="sm:col-span-5">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Add entry"}
        </Button>
      </div>
    </form>
  );
}
