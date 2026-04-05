import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { AnimatedNumber } from "../ui/AnimatedNumber";
import {
  getTotalBalance,
  getTotalIncome,
  getTotalExpenses,
} from "../../utils/calculations";

const cards = [
  {
    key: "balance",
    label: "Total Balance",
    icon: Wallet,
    color: "indigo",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    textColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    key: "income",
    label: "Total Income",
    icon: TrendingUp,
    color: "emerald",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "expenses",
    label: "Total Expenses",
    icon: TrendingDown,
    color: "red",
    iconBg: "bg-red-100 dark:bg-red-900/30",
    iconColor: "text-red-600 dark:text-red-400",
    textColor: "text-red-600 dark:text-red-400",
  },
];

export function SummaryCards() {
  const { transactions } = useApp();

  // Memoized so we don't recalculate on every render
  const stats = useMemo(
    () => ({
      balance: getTotalBalance(transactions),
      income: getTotalIncome(transactions),
      expenses: getTotalExpenses(transactions),
    }),
    [transactions]
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map(({ key, label, icon: Icon, iconBg, iconColor, textColor }, i) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
            delay: i * 0.1,
          }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow cursor-default"
        >
          <div className="flex items-start justify-between mb-4">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              {label}
            </p>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBg}`}>
              <Icon size={18} className={iconColor} />
            </div>
          </div>
          <p className={`text-2xl font-bold tracking-tight ${textColor}`}>
            <AnimatedNumber value={stats[key]} prefix="₹" />
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {transactions.length} transactions
          </p>
        </motion.div>
      ))}
    </div>
  );
}
