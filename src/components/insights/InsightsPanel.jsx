import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Award, Calendar } from "lucide-react";
import { useApp } from "../../context/AppContext";
import {
  getHighestSpendingCategory,
  getMonthlyComparison,
  getSpendingByCategory,
} from "../../utils/calculations";
import { formatCurrency } from "../../utils/formatters";

function InsightCard({ icon: Icon, iconClass, title, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconClass}`}>
          <Icon size={16} />
        </div>
        <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {title}
        </h4>
      </div>
      {children}
    </motion.div>
  );
}

export function InsightsPanel() {
  const { transactions } = useApp();

  const topCategory = useMemo(
    () => getHighestSpendingCategory(transactions),
    [transactions]
  );

  const { thisMonthExp, lastMonthExp, percentChange } = useMemo(
    () => getMonthlyComparison(transactions),
    [transactions]
  );

  const categoryData = useMemo(
    () => getSpendingByCategory(transactions),
    [transactions]
  );

  const totalExpenses = categoryData.reduce((s, c) => s + c.value, 0);

  if (!transactions.length) {
    return (
      <div className="text-center py-10 text-slate-400 text-sm">
        Add some transactions to see insights
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Highest spending category */}
      <InsightCard
        icon={Award}
        iconClass="bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
        title="Top Spending Category"
        delay={0}
      >
        {topCategory ? (
          <>
            <p className="text-xl font-bold text-slate-800 dark:text-slate-100">
              {topCategory.name}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {formatCurrency(topCategory.value)} spent
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {totalExpenses > 0
                ? `${Math.round((topCategory.value / totalExpenses) * 100)}% of total expenses`
                : ""}
            </p>
          </>
        ) : (
          <p className="text-sm text-slate-400">No expense data</p>
        )}
      </InsightCard>

      {/* Monthly comparison */}
      <InsightCard
        icon={Calendar}
        iconClass="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
        title="Monthly Comparison"
        delay={0.08}
      >
        <div className="space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">This month</span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {formatCurrency(thisMonthExp)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Last month</span>
            <span className="font-medium text-slate-600 dark:text-slate-400">
              {formatCurrency(lastMonthExp)}
            </span>
          </div>
          {lastMonthExp > 0 && (
            <div
              className={`flex items-center gap-1 text-xs font-medium mt-2 ${
                percentChange > 0
                  ? "text-red-500"
                  : percentChange < 0
                  ? "text-emerald-500"
                  : "text-slate-400"
              }`}
            >
              {percentChange > 0 ? (
                <TrendingUp size={13} />
              ) : (
                <TrendingDown size={13} />
              )}
              {Math.abs(percentChange)}%{" "}
              {percentChange > 0 ? "more" : "less"} than last month
            </div>
          )}
        </div>
      </InsightCard>

      {/* Category breakdown list */}
      <InsightCard
        icon={TrendingUp}
        iconClass="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
        title="Expense Breakdown"
        delay={0.16}
      >
        <div className="space-y-2 mt-1">
          {categoryData.slice(0, 4).map((cat) => {
            const pct = totalExpenses > 0 ? (cat.value / totalExpenses) * 100 : 0;
            return (
              <div key={cat.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 dark:text-slate-400">{cat.name}</span>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">
                    {Math.round(pct)}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="h-full bg-indigo-500 dark:bg-indigo-400 rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </InsightCard>
    </div>
  );
}
