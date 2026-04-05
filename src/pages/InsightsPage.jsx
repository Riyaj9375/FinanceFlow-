import { InsightsPanel } from "../components/insights/InsightsPanel";
import { Lightbulb, Info, Target } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export function InsightsPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-5xl mx-auto"
    >
      <motion.div variants={itemVariants} className="mb-6 border-b border-slate-200 dark:border-slate-800 pb-5">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Lightbulb className="text-amber-500" size={24} />
          Smart Insights
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
          Your personal financial analyst. We track your spending patterns over time, compare them month-to-month, and break down where your money is actually going so you can make informed decisions.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div variants={itemVariants} className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/50 p-4 rounded-xl flex gap-3">
          <div className="mt-0.5">
            <Info size={18} className="text-blue-500" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-400 mb-1">How this works</h4>
            <p className="text-xs text-blue-600/80 dark:text-blue-300/70 leading-relaxed">
              We analyze your transaction history up to the current date to identify trends. Reductions in expenses show as negative percentages (which is good!).
            </p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/50 p-4 rounded-xl flex gap-3 md:col-span-2">
          <div className="mt-0.5">
            <Target size={18} className="text-indigo-500" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-indigo-800 dark:text-indigo-400 mb-1">Your Goal for This Month</h4>
            <p className="text-xs text-indigo-600/80 dark:text-indigo-300/70 leading-relaxed">
              Try to keep your top spending category from growing more than 5% compared to last month. Setting limits on discretionary spending is the fastest path to growing your savings.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-2 sm:p-6 shadow-sm">
        <InsightsPanel />
      </motion.div>
    </motion.div>
  );
}
