import { TransactionTable } from "../components/transactions/TransactionTable";
import { motion } from "framer-motion";

export function TransactionsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-6 flex-1 flex flex-col h-full h-full min-h-0"
    >
      <div className="mb-2">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          Transactions
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          View, search, and filter your transaction history.
        </p>
      </div>

      <div className="flex-1 min-h-0">
        <TransactionTable />
      </div>
    </motion.div>
  );
}
