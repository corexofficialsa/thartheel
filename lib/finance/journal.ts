// Fixed lists for finance journal entries (dropdowns), and who is entering.

export const FINANCE_CATEGORIES = [
  "Fees",
  "Registration fee",
  "Salary",
  "Technical support charge",
  "Technical maintenance",
  "Rent",
  "Utilities",
  "Books & stationery",
  "Marketing",
  "Bank charges",
  "Other",
] as const;

// Finance team members who enter journals (they share the finance login).
export const ENTERED_BY = ["Shahajas", "Mufeed"] as const;
export type EnteredBy = (typeof ENTERED_BY)[number];

export const ENTERED_BY_COOKIE = "finance_entered_by";

export function isEnteredBy(value: unknown): value is EnteredBy {
  return typeof value === "string" && (ENTERED_BY as readonly string[]).includes(value);
}

// Ledger category for each salary type.
export const SALARY_LEDGER_CATEGORY = {
  staff: "Salary",
  tech_support: "Technical support charge",
  tech_maintenance: "Technical maintenance",
} as const;
