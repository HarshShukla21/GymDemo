export type Role = "admin" | "trainer" | "user";
export type TrainingType = "weight" | "cardio" | "both";
export type Level = "beginner" | "pro";

export interface Branch {
  id: string;
  name: string;
  location: string;
  image: string;
  phone: string;
  prices: { basic: number; standard: number; premium: number };
}

export interface Account {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  branchId: string;
  // user fields
  trainingType?: TrainingType;
  trainerRequired?: boolean;
  trainerId?: string;
  level?: Level;
  plan?: "basic" | "standard" | "premium";
  joinDate: string;
  planExpiry?: string;
  paid?: boolean;
  // trainer fields
  salary?: number;
  specialty?: string;
}

export interface Payment {
  id: string;
  userId: string;
  userName: string;
  branchId: string;
  amount: number;
  date: string;
  method: string;
  description: string;
}

export interface FinanceEntry {
  id: string;
  branchId: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
  note: string;
}

export interface SalaryPayment {
  id: string;
  trainerId: string;
  trainerName: string;
  branchId: string;
  amount: number;
  date: string;
}

export interface Workout {
  id: string;
  userId: string;
  date: string;
  category: "weight" | "cardio";
  name: string;
  duration?: number; // minutes (cardio)
  reps?: number;
  sets?: number;
  weight?: number; // kg (weight training)
}

export interface BodyMetric {
  id: string;
  userId: string;
  date: string;
  weight: number;
  height: number;
  note?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: "info" | "warning" | "success";
}

export interface ChatMessage {
  id: string;
  from: string;
  to: string;
  text: string;
  date: string;
}

export interface ContactQuery {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}

export interface AppData {
  branches: Branch[];
  accounts: Account[];
  payments: Payment[];
  finances: FinanceEntry[];
  salaries: SalaryPayment[];
  workouts: Workout[];
  metrics: BodyMetric[];
  notifications: AppNotification[];
  messages: ChatMessage[];
  queries: ContactQuery[];
}