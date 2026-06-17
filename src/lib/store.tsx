import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { seedData } from "./seed";
import type {
  Account,
  AppData,
  AppNotification,
  BodyMetric,
  ChatMessage,
  ContactQuery,
  FinanceEntry,
  Payment,
  SalaryPayment,
  Workout,
} from "./types";

const DATA_KEY = "ff_data_v1";
const SESSION_KEY = "ff_session_v1";

const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();

function loadData(): AppData {
  if (typeof window === "undefined") return seedData;
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) return JSON.parse(raw) as AppData;
  } catch { /* ignore */ }
  localStorage.setItem(DATA_KEY, JSON.stringify(seedData));
  return seedData;
}

interface StoreContextValue {
  data: AppData;
  currentUser: Account | null;
  login: (email: string, password: string) => Account | null;
  logout: () => void;
  register: (account: Omit<Account, "id" | "joinDate"> & { id?: string }) => Account;
  addPayment: (p: Omit<Payment, "id">) => void;
  addFinance: (f: Omit<FinanceEntry, "id">) => void;
  addSalary: (s: Omit<SalaryPayment, "id">) => void;
  addTrainer: (t: Omit<Account, "id" | "joinDate" | "role">) => void;
  addWorkout: (w: Omit<Workout, "id">) => void;
  addMetric: (m: Omit<BodyMetric, "id">) => void;
  addMessage: (m: Omit<ChatMessage, "id" | "date">) => void;
  addQuery: (q: Omit<ContactQuery, "id" | "date">) => void;
  markNotificationRead: (id: string) => void;
  addNotification: (n: Omit<AppNotification, "id" | "date" | "read">) => void;
  reset: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(seedData);
  const [currentUser, setCurrentUser] = useState<Account | null>(null);

  useEffect(() => {
    const loaded = loadData();
    setData(loaded);
    try {
      const sid = localStorage.getItem(SESSION_KEY);
      if (sid) {
        const u = loaded.accounts.find((a) => a.id === sid) ?? null;
        setCurrentUser(u);
      }
    } catch { /* ignore */ }
  }, []);

  const persist = (next: AppData) => {
    setData(next);
    try { localStorage.setItem(DATA_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const update = (fn: (d: AppData) => AppData) => persist(fn(data));

  const login: StoreContextValue["login"] = (email, password) => {
    const u = data.accounts.find(
      (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password,
    );
    if (u) {
      setCurrentUser(u);
      try { localStorage.setItem(SESSION_KEY, u.id); } catch { /* ignore */ }
      return u;
    }
    return null;
  };

  const logout = () => {
    setCurrentUser(null);
    try { localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
  };

  const register: StoreContextValue["register"] = (account) => {
    const acc: Account = { ...account, id: account.id ?? uid(), joinDate: now().slice(0, 10) };
    const next = { ...data, accounts: [...data.accounts, acc] };
    persist(next);
    setCurrentUser(acc);
    try { localStorage.setItem(SESSION_KEY, acc.id); } catch { /* ignore */ }
    return acc;
  };

  const addPayment: StoreContextValue["addPayment"] = (p) =>
    update((d) => ({ ...d, payments: [{ ...p, id: uid() }, ...d.payments] }));

  const addFinance: StoreContextValue["addFinance"] = (f) =>
    update((d) => ({ ...d, finances: [{ ...f, id: uid() }, ...d.finances] }));

  const addSalary: StoreContextValue["addSalary"] = (s) =>
    update((d) => ({ ...d, salaries: [{ ...s, id: uid() }, ...d.salaries] }));

  const addTrainer: StoreContextValue["addTrainer"] = (t) =>
    update((d) => ({
      ...d,
      accounts: [...d.accounts, { ...t, id: uid(), role: "trainer", joinDate: now().slice(0, 10) }],
    }));

  const addWorkout: StoreContextValue["addWorkout"] = (w) =>
    update((d) => ({ ...d, workouts: [{ ...w, id: uid() }, ...d.workouts] }));

  const addMetric: StoreContextValue["addMetric"] = (m) =>
    update((d) => ({ ...d, metrics: [{ ...m, id: uid() }, ...d.metrics] }));

  const addMessage: StoreContextValue["addMessage"] = (m) =>
    update((d) => ({ ...d, messages: [...d.messages, { ...m, id: uid(), date: now() }] }));

  const addQuery: StoreContextValue["addQuery"] = (q) =>
    update((d) => ({ ...d, queries: [{ ...q, id: uid(), date: now() }, ...d.queries] }));

  const addNotification: StoreContextValue["addNotification"] = (n) =>
    update((d) => ({ ...d, notifications: [{ ...n, id: uid(), date: now(), read: false }, ...d.notifications] }));

  const markNotificationRead: StoreContextValue["markNotificationRead"] = (id) =>
    update((d) => ({
      ...d,
      notifications: d.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));

  const reset = () => {
    try { localStorage.removeItem(DATA_KEY); localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    persist(seedData);
    setCurrentUser(null);
  };

  return (
    <StoreContext.Provider
      value={{
        data,
        currentUser,
        login,
        logout,
        register,
        addPayment,
        addFinance,
        addSalary,
        addTrainer,
        addWorkout,
        addMetric,
        addMessage,
        addQuery,
        markNotificationRead,
        addNotification,
        reset,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

// helpers
export const fmt = (n: number) => `$${n.toLocaleString()}`;
export const branchName = (data: AppData, id: string) => data.branches.find((b) => b.id === id)?.name ?? "—";