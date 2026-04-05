import { ModalWrapper } from "../ui/ModalWrapper";
import { Badge } from "../ui/Badge";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { 
  Calendar, 
  Tag, 
  Activity, 
  FileText, 
  TrendingUp, 
  TrendingDown,
  Hash
} from "lucide-react";

export function TransactionDetailsModal({ isOpen, onClose, transaction }) {
  if (!transaction) return null;

  const isIncome = transaction.type === "income";
  const Icon = isIncome ? TrendingUp : TrendingDown;

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Transaction Details">
      <div className="space-y-6">
        {/* Header Amount */}
        <div className="flex flex-col items-center justify-center py-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
            isIncome 
              ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" 
              : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
          }`}>
            <Icon size={24} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            {transaction.type}
          </span>
          <h2 className={`text-3xl font-bold ${
            isIncome ? "text-emerald-600 dark:text-emerald-400" : "text-slate-800 dark:text-slate-100"
          }`}>
            {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
          </h2>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-500">
              <Calendar size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-400">Date recorded</p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {formatDate(transaction.date)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-500">
              <Tag size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-400">Category</p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {transaction.category}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-500">
              <Hash size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-400">Transaction ID</p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 font-mono">
                {transaction.id}
              </p>
            </div>
          </div>

          {transaction.description && (
            <div className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-500">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-400">Description / Note</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-0.5">
                  {transaction.description}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-2">
          <button 
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
