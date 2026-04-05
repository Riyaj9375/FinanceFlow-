import { SummaryCards } from "../components/dashboard/SummaryCards";
import { BalanceChart } from "../components/dashboard/BalanceChart";
import { CategoryChart } from "../components/dashboard/CategoryChart";
import { ShieldCheck, TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export function Overview() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="mb-2">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          Dashboard Overview <Sparkles size={18} className="text-amber-500" />
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Welcome back! Here is a high-level view of your financial health. Monitor your cash flow, track spending categories, and identify trends to optimize your wealth over time.
        </p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <SummaryCards />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left side: large chart */}
        <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2">
          <BalanceChart />
        </motion.div>

        {/* Right side: smaller chart + extra info */}
        <div className="col-span-1 space-y-6">
          <motion.div variants={itemVariants}>
            <CategoryChart />
          </motion.div>

          {/* Additional info card */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-indigo-500" />
              Financial Tip of the Day
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              Consider applying the <strong>50/30/20 rule</strong> to your income: 50% for needs, 30% for wants, and 20% dedicated strictly to savings and paying off debt.
            </p>

            <div className="flex items-center gap-2 px-3 py-2.5 bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/50 rounded-xl">
              <ShieldCheck size={16} className="text-green-600 dark:text-green-500" />
              <span className="text-xs font-medium text-green-700 dark:text-green-400">
                Data secured with bank-grade encryption
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
