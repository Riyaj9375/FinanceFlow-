import { format, parseISO } from "date-fns";

// Format as Indian Rupees — keeping it consistent across the whole app
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Readable date like "Jan 5, 2025"
export function formatDate(dateStr) {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

// Short month label like "Jan 2025" — used in chart axes
export function formatMonthLabel(dateStr) {
  return format(parseISO(dateStr), "MMM yyyy");
}

// Generate a v4-like unique ID without importing uuid
export function generateId() {
  return "txn_" + Math.random().toString(36).slice(2, 11);
}
