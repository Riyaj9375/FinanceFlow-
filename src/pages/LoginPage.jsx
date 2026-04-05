import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, TrendingUp, ShieldCheck, LogIn, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Dummy credentials — in a real app this would hit an API
const CREDENTIALS = [
  {
    email: "admin@financeflow.com",
    password: "admin123",
    role: "admin",
    name: "Alex Morgan",
    avatar: "AM",
  },
  {
    email: "viewer@financeflow.com",
    password: "viewer123",
    role: "viewer",
    name: "Sam Carter",
    avatar: "SC",
  },
];

const HINTS = [
  { label: "Admin", email: "admin@financeflow.com", password: "admin123", color: "indigo" },
  { label: "Viewer", email: "viewer@financeflow.com", password: "viewer123", color: "slate" },
];

export function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  // Fill-in quick login — saves demo friction
  const fillCredentials = (hint) => {
    setForm({ email: hint.email, password: hint.password });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    // Small delay to make the loading state visible — feels more real
    setTimeout(() => {
      const match = CREDENTIALS.find(
        (c) => c.email === form.email.trim().toLowerCase() && c.password === form.password
      );

      if (match) {
        onLogin({ name: match.name, email: match.email, role: match.role, avatar: match.avatar });
      } else {
        setError("Invalid email or password. Try the hints below.");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">

      {/* ── Left panel: image + branding ── */}
      <motion.div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Background image */}
        <img
          src="/login-panel.png"
          alt="FinanceFlow visual"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay gradient so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

        {/* Content on top of image */}
        <div className="relative z-10 flex flex-col justify-between p-10 w-full">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg">
              <TrendingUp size={18} className="text-white" />
            </div>
            <span className="text-white text-lg font-bold tracking-tight">FinanceFlow</span>
          </div>

          {/* Bottom copy */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-3xl font-bold text-white leading-snug mb-3"
            >
              Your finances,{" "}
              <span className="text-indigo-400">crystal clear.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="text-slate-300 text-sm leading-relaxed max-w-xs"
            >
              Track income, manage expenses, and understand your spending patterns — all in one
              beautifully designed dashboard.
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* ── Right panel: login form ── */}
      <motion.div
        className="flex-1 flex flex-col p-6 lg:p-12 relative"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Top right theme toggle */}
        <div className="absolute top-6 right-6 lg:top-12 lg:right-12">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="w-full max-w-md m-auto">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <TrendingUp size={15} className="text-white" />
            </div>
            <span className="text-slate-800 dark:text-white font-bold text-base">FinanceFlow</span>
          </div>

          <div className="mb-7">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-1.5">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sign in to access your dashboard
            </p>
          </div>

          {/* Quick login hints */}
          <div className="mb-6">
            <p className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wide">
              Quick login (demo)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {HINTS.map((hint) => (
                <button
                  key={hint.label}
                  type="button"
                  onClick={() => fillCredentials(hint)}
                  className={`group flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-left transition-all hover:scale-[1.01] active:scale-100 ${
                    hint.color === "indigo"
                      ? "border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 hover:border-indigo-400 dark:hover:border-indigo-600"
                      : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-400 dark:hover:border-slate-500"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      hint.color === "indigo"
                        ? "bg-indigo-600"
                        : "bg-slate-600 dark:bg-slate-500"
                    }`}
                  >
                    <ShieldCheck size={13} className="text-white" />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        hint.color === "indigo"
                          ? "text-indigo-700 dark:text-indigo-400"
                          : "text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {hint.label}
                    </p>
                    <p className="text-[10px] text-slate-400 leading-none mt-0.5">
                      Click to fill
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            <span className="text-xs text-slate-400">or enter manually</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Email address
              </label>
              <input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition ${
                  error
                    ? "border-red-400 dark:border-red-500"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className={`w-full pl-4 pr-11 py-2.5 text-sm rounded-xl border bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition ${
                    error
                      ? "border-red-400 dark:border-red-500"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-3 py-2"
              >
                {error}
              </motion.p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-medium text-sm py-2.5 rounded-xl transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed mt-1"
            >
              {loading ? (
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              ) : (
                <LogIn size={15} />
              )}
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Credential reference */}
          <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-500 mb-2">
              Demo credentials
            </p>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">admin@financeflow.com</span>
                <span className="font-mono text-slate-400">admin123</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">viewer@financeflow.com</span>
                <span className="font-mono text-slate-400">viewer123</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
