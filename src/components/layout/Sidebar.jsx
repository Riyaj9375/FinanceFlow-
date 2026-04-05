import {
  LayoutDashboard,
  ListOrdered,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Transactions", icon: ListOrdered, href: "/transactions" },
  { label: "Insights", icon: Lightbulb, href: "/insights" },
];

export function Sidebar({ mobileOpen, onClose, desktopCollapsed }) {
  // Animation variants for text nodes
  const textAnimation = {
    initial: { opacity: 0, width: 0, display: "none" },
    animate: { opacity: 1, width: "auto", display: "block" },
    exit: { opacity: 0, width: 0, transition: { duration: 0.2 } },
    transition: { duration: 0.3 }
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-20 bg-black/30 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside
        className={`
          fixed top-0 left-0 h-full z-30 flex flex-col
          bg-white dark:bg-slate-900
          border-r border-slate-100 dark:border-slate-800
          transition-all duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"}
          lg:translate-x-0 lg:static lg:z-auto
          ${desktopCollapsed ? "lg:w-20" : "lg:w-64"}
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center py-5 border-b border-slate-100 dark:border-slate-800 transition-all duration-300 ${desktopCollapsed ? "justify-center px-0" : "px-6 gap-2.5"}`}
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <TrendingUp size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {!desktopCollapsed && (
              <motion.span 
                {...textAnimation}
                className="text-base font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap overflow-hidden"
              >
                FinanceFlow
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav
          className={`flex-1 py-4 space-y-1 ${desktopCollapsed ? "px-2" : "px-3"}`}
        >
          {navItems.map(({ label, icon: Icon, href }) => (
            <NavLink
              key={label}
              to={href}
              onClick={onClose}
              title={desktopCollapsed ? label : ""}
              className={({ isActive }) =>
                `flex items-center rounded-xl text-sm font-medium transition-all group ${
                  desktopCollapsed ? "justify-center p-3" : "gap-3 px-3 py-2.5"
                } ${
                  isActive
                    ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    className={`transition-colors shrink-0 ${
                      isActive
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                    }`}
                  />
                  <AnimatePresence>
                    {!desktopCollapsed && (
                      <motion.span 
                        {...textAnimation}
                        className="whitespace-nowrap overflow-hidden"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div
          className={`py-4 border-t border-slate-100 dark:border-slate-800 transition-all duration-300 ${desktopCollapsed ? "px-0 flex justify-center" : "px-6"}`}
        >
          <AnimatePresence mode="wait">
            {!desktopCollapsed ? (
              <motion.p 
                key="full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, display: "none" }}
                className="text-xs text-slate-400 whitespace-nowrap overflow-hidden"
              >
                © 2026 FinanceFlow
              </motion.p>
            ) : (
              <motion.p 
                key="mini"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] text-slate-400"
              >
                ©
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </>
  );
}
