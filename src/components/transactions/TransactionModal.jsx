import { useState, useEffect } from "react";
import { ModalWrapper } from "../ui/ModalWrapper";
import { Button } from "../ui/Button";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

const CATEGORIES = [
  "Salary",
  "Freelance",
  "Food",
  "Rent",
  "Utilities",
  "Shopping",
  "Health",
  "Travel",
  "Entertainment",
  "Other",
];

const emptyForm = {
  amount: "",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
  type: "expense",
  description: "",
};

export function TransactionModal({ isOpen, onClose, editTarget }) {
  const { addTransaction, editTransaction } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // When editing, pre-fill the form with the target transaction's values
  useEffect(() => {
    if (editTarget) {
      setForm({
        amount: String(editTarget.amount),
        category: editTarget.category,
        date: editTarget.date,
        type: editTarget.type,
        description: editTarget.description || "",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editTarget, isOpen]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear error on change so validation feels responsive
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) {
      newErrors.amount = "Enter a valid amount greater than 0";
    }
    if (!form.date) {
      newErrors.date = "Date is required";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    const payload = {
      ...form,
      amount: parseFloat(form.amount),
    };

    if (editTarget) {
      editTransaction({ ...editTarget, ...payload });
      toast.success("Transaction updated");
    } else {
      addTransaction(payload);
      toast.success("Transaction added");
    }

    onClose();
  };

  const inputClass =
    "w-full px-3 py-2 text-sm rounded-xl border bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition";

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={editTarget ? "Edit Transaction" : "Add Transaction"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Amount */}
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Amount (₹)
          </label>
          <input
            type="number"
            min="1"
            step="0.01"
            placeholder="e.g. 5000"
            value={form.amount}
            onChange={(e) => handleChange("amount", e.target.value)}
            className={`${inputClass} ${
              errors.amount
                ? "border-red-400 dark:border-red-500"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
          {errors.amount && (
            <p className="text-xs text-red-500 mt-1">{errors.amount}</p>
          )}
        </div>

        {/* Type */}
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Type
          </label>
          <div className="flex gap-2">
            {["income", "expense"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleChange("type", t)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize border transition-all ${
                  form.type === t
                    ? t === "income"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-700 dark:text-emerald-400"
                      : "bg-red-50 border-red-300 text-red-700 dark:bg-red-900/30 dark:border-red-700 dark:text-red-400"
                    : "border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className={`${inputClass} border-slate-200 dark:border-slate-700 cursor-pointer`}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className={`${inputClass} ${
              errors.date
                ? "border-red-400 dark:border-red-500"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
          {errors.date && (
            <p className="text-xs text-red-500 mt-1">{errors.date}</p>
          )}
        </div>

        {/* Description (optional) */}
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Description{" "}
            <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Monthly rent"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className={`${inputClass} border-slate-200 dark:border-slate-700`}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            {editTarget ? "Save Changes" : "Add Transaction"}
          </Button>
        </div>
      </form>
    </ModalWrapper>
  );
}
