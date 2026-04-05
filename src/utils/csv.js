import { formatDate } from "./formatters";

// Build and trigger download of a CSV file from the transactions list.
// Using a data URI keeps this dependency-free and clean.
export function exportToCSV(transactions) {
  const headers = ["Date", "Category", "Type", "Amount", "Description"];

  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.category,
    t.type,
    t.amount,
    `"${t.description || ""}"`, // Wrap in quotes to handle any commas in descriptions
  ]);

  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();

  // Clean up the object URL after the download starts
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
