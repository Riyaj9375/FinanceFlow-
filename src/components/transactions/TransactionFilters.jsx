import { Search, SlidersHorizontal } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function TransactionFilters() {
  const { filters, setFilter } = useApp();

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search by category or description */}
      <div className="relative flex-1">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          placeholder="Search by category..."
          value={filters.search}
          onChange={(e) => setFilter({ search: e.target.value })}
          className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
        />
      </div>

      {/* Type filter */}
      <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
        {["all", "income", "expense"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter({ type })}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
              filters.type === type
                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={14} className="text-slate-400 shrink-0" />
        <select
          value={filters.sortBy}
          onChange={(e) => setFilter({ sortBy: e.target.value })}
          className="text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition cursor-pointer"
        >
          <option value="date">Sort: Date</option>
          <option value="amount">Sort: Amount</option>
        </select>
      </div>
    </div>
  );
}
