import { parseISO, format, startOfMonth } from "date-fns";

// Get running balance (income minus expenses) across all transactions
export function getTotalBalance(transactions) {
  return transactions.reduce((acc, txn) => {
    return txn.type === "income" ? acc + txn.amount : acc - txn.amount;
  }, 0);
}

export function getTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

// Group expenses by category for the pie chart
export function getSpendingByCategory(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const grouped = {};

  for (const txn of expenses) {
    grouped[txn.category] = (grouped[txn.category] || 0) + txn.amount;
  }

  return Object.entries(grouped).map(([name, value]) => ({ name, value }));
}

// Build monthly totals for the balance line chart.
// Returns an array like [{month: "Jan 2025", income: 100000, expenses: 30000, balance: 70000}]
export function getMonthlyTotals(transactions) {
  const monthly = {};

  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  for (const txn of sorted) {
    const key = format(startOfMonth(parseISO(txn.date)), "yyyy-MM");
    if (!monthly[key]) {
      monthly[key] = { month: format(parseISO(txn.date), "MMM yy"), income: 0, expenses: 0 };
    }
    if (txn.type === "income") {
      monthly[key].income += txn.amount;
    } else {
      monthly[key].expenses += txn.amount;
    }
  }

  // Add running balance to each month entry
  let runningBalance = 0;
  return Object.values(monthly).map((m) => {
    runningBalance += m.income - m.expenses;
    return { ...m, balance: runningBalance };
  });
}

// Find the category with the highest total spending
export function getHighestSpendingCategory(transactions) {
  const byCategory = getSpendingByCategory(transactions);
  if (!byCategory.length) return null;
  return byCategory.reduce((max, cat) => (cat.value > max.value ? cat : max));
}

// Compare current month vs previous month expenses
export function getMonthlyComparison(transactions) {
  const now = new Date();
  const thisMonth = format(now, "yyyy-MM");
  const lastMonth = format(
    new Date(now.getFullYear(), now.getMonth() - 1, 1),
    "yyyy-MM"
  );

  const thisMonthExp = transactions
    .filter(
      (t) =>
        t.type === "expense" && t.date.startsWith(thisMonth)
    )
    .reduce((s, t) => s + t.amount, 0);

  const lastMonthExp = transactions
    .filter(
      (t) =>
        t.type === "expense" && t.date.startsWith(lastMonth)
    )
    .reduce((s, t) => s + t.amount, 0);

  const diff =
    lastMonthExp > 0
      ? Math.round(((thisMonthExp - lastMonthExp) / lastMonthExp) * 100)
      : 0;

  return { thisMonthExp, lastMonthExp, percentChange: diff };
}
