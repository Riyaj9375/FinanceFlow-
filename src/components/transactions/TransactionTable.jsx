import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Trash2, Download, Plus, ArrowUpDown } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { TransactionFilters } from "./TransactionFilters";
import { TransactionModal } from "./TransactionModal";
import { TransactionDetailsModal } from "./TransactionDetailsModal";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { exportToCSV } from "../../utils/csv";
import toast from "react-hot-toast";

export function TransactionTable() {
  const { transactions, filters, role, deleteTransaction } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [viewTarget, setViewTarget] = useState(null);

  // Apply search, type filter, and sort in one pass — keeps this readable
  const filtered = useMemo(() => {
    let result = [...transactions];

    if (filters.search) {
      const term = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.category.toLowerCase().includes(term) ||
          (t.description || "").toLowerCase().includes(term)
      );
    }

    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    result.sort((a, b) => {
      if (filters.sortBy === "amount") return b.amount - a.amount;
      return new Date(b.date) - new Date(a.date);
    });

    return result;
  }, [transactions, filters]);

  const handleEdit = (e, txn) => {
    e.stopPropagation();
    setEditTarget(txn);
    setModalOpen(true);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    deleteTransaction(id);
    toast.error("Transaction deleted", { icon: "🗑️" });
  };

  const handleAdd = () => {
    setEditTarget(null);
    setModalOpen(true);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
      {/* Table header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Transactions
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {filtered.length} of {transactions.length} shown
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportToCSV(transactions)}
          >
            <Download size={14} />
            Export CSV
          </Button>
          {role === "admin" && (
            <Button variant="primary" size="sm" onClick={handleAdd}>
              <Plus size={14} />
              Add Transaction
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800">
        <TransactionFilters />
      </div>

      {/* Table body */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-slate-400 text-sm">No transactions found</p>
            <p className="text-slate-300 dark:text-slate-600 text-xs mt-1">
              Try adjusting your filters or add a new transaction
            </p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {["Date", "Category", "Type", "Amount", ...(role === "admin" ? ["Actions"] : [])].map(
                  (col) => (
                    <th
                      key={col}
                      className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {filtered.map((txn) => (
                  <motion.tr
                    key={txn.id}
                    onClick={() => setViewTarget(txn)}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="border-b border-slate-50 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group cursor-pointer"
                  >
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {formatDate(txn.date)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="text-slate-700 dark:text-slate-200 font-medium">
                          {txn.category}
                        </p>
                        {txn.description && (
                          <p className="text-xs text-slate-400 truncate max-w-[180px]">
                            {txn.description}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant={txn.type}>{txn.type}</Badge>
                    </td>
                    <td className="px-5 py-3.5 font-semibold whitespace-nowrap">
                      <span
                        className={
                          txn.type === "income"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-red-600 dark:text-red-400"
                        }
                      >
                        {txn.type === "income" ? "+" : "-"}
                        {formatCurrency(txn.amount)}
                      </span>
                    </td>
                    {role === "admin" && (
                      <td className="px-5 py-3.5 flex items-center justify-start">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => handleEdit(e, txn)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 dark:hover:text-indigo-400 transition-colors"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={(e) => handleDelete(e, txn.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 dark:hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {/* Add/Edit Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editTarget={editTarget}
      />
      
      {/* Details Modal */}
      <TransactionDetailsModal
        isOpen={viewTarget !== null}
        onClose={() => setViewTarget(null)}
        transaction={viewTarget}
      />
    </div>
  );
}
