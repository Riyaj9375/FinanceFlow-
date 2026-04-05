import { createContext, useContext, useEffect, useReducer } from "react";
import { seedTransactions } from "../data/seed";
import { generateId } from "../utils/formatters";

// Bump this string whenever seed data changes — forces a localStorage refresh
// so users always get the latest data without manually clearing storage.
const SEED_VERSION = "v2";

const AppContext = createContext(null);

function appReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload, isLoggedIn: true };

    case "LOGOUT":
      return { ...state, user: null, isLoggedIn: false };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    default:
      return state;
  }
}

function getInitialState() {
  const savedUser = localStorage.getItem("user");
  const savedVersion = localStorage.getItem("seedVersion");

  // If the seed version has changed, wipe old transactions and reload fresh data.
  // This way users automatically get updated seed data on next load.
  const isStaleData = savedVersion !== SEED_VERSION;
  if (isStaleData) {
    localStorage.removeItem("transactions");
    localStorage.setItem("seedVersion", SEED_VERSION);
  }

  const savedTransactions = localStorage.getItem("transactions");

  return {
    isLoggedIn: !!savedUser,
    user: savedUser ? JSON.parse(savedUser) : null,
    transactions: savedTransactions
      ? JSON.parse(savedTransactions)
      : seedTransactions,
    filters: {
      search: "",
      type: "all",
      sortBy: "date",
    },
  };
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, getInitialState);

  // Persist transactions whenever they change
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  // Persist user session — role is embedded in the user object
  useEffect(() => {
    if (state.user) {
      localStorage.setItem("user", JSON.stringify(state.user));
    } else {
      localStorage.removeItem("user");
    }
  }, [state.user]);

  const login = (userData) => {
    dispatch({ type: "LOGIN", payload: userData });
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const addTransaction = (txnData) => {
    dispatch({ type: "ADD_TRANSACTION", payload: { ...txnData, id: generateId() } });
  };

  const editTransaction = (txn) => {
    dispatch({ type: "EDIT_TRANSACTION", payload: txn });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  };

  const setFilter = (filterUpdate) => {
    dispatch({ type: "SET_FILTER", payload: filterUpdate });
  };

  // The role lives on the user object — so role-based checks read from state.user.role
  const role = state.user?.role || "viewer";

  return (
    <AppContext.Provider
      value={{
        ...state,
        role,
        login,
        logout,
        addTransaction,
        editTransaction,
        deleteTransaction,
        setFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
