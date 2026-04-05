import { Moon, Sun, Menu, LogOut, ShieldCheck, Eye } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

export function Header({ onMenuClick, onDesktopToggle, desktopCollapsed }) {
  const { isDark, toggleTheme } = useTheme();
  const { user, role, logout } = useApp();

  const handleLogout = () => {
    logout();
    toast.success("Signed out successfully");
  };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-3.5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      {/* Left: hamburger (mobile/desktop) + page title */}
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Open menu"
        >
          <Menu size={20} />
        </button>
        {/* Desktop menu toggle */}
        <button
          onClick={onDesktopToggle}
          className="hidden lg:flex p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={desktopCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-base font-semibold text-slate-800 dark:text-slate-100">
            Finance Dashboard
          </h1>
          <p className="text-xs text-slate-400 hidden sm:block">
            Track your income, expenses, and insights
          </p>
        </div>
      </div>

      {/* Right: role badge + user info + theme + logout */}
      <div className="flex items-center gap-2">

        {/* Role badge */}
        <div
          className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
            role === "admin"
              ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-400"
              : "bg-slate-100 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400"
          }`}
        >
          {role === "admin" ? <ShieldCheck size={12} /> : <Eye size={12} />}
          {role === "admin" ? "Admin" : "Viewer"}
        </div>

        {/* User avatar + name */}
        {user && (
          <div className="flex items-center gap-2 pl-1">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-white">{user.avatar}</span>
            </div>
            <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-300">
              {user.name}
            </span>
          </div>
        )}

        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 border border-transparent hover:border-red-200 dark:hover:border-red-800 transition-all"
          title="Sign out"
        >
          <LogOut size={14} />
          <span className="hidden sm:inline">Sign out</span>
        </button>
      </div>
    </header>
  );
}
