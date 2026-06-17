import branch1 from "@/assets/branch-1.jpg";
import branch2 from "@/assets/branch-2.jpg";
import branch3 from "@/assets/branch-3.jpg";
import type { AppData } from "./types";

const today = new Date();
const iso = (d: Date) => d.toISOString().slice(0, 10);
const daysAgo = (n: number) => iso(new Date(today.getTime() - n * 86400000));
const daysAhead = (n: number) => iso(new Date(today.getTime() + n * 86400000));

export const seedData: AppData = {
  branches: [
    {
      id: "b1",
      name: "Fitness Fever — Downtown",
      location: "221 Iron Street, Downtown",
      image: branch1,
      phone: "+1 (555) 010-1111",
      prices: { basic: 39, standard: 59, premium: 89 },
    },
    {
      id: "b2",
      name: "Fitness Fever — Riverside",
      location: "88 Cardio Avenue, Riverside",
      image: branch2,
      phone: "+1 (555) 010-2222",
      prices: { basic: 35, standard: 55, premium: 85 },
    },
    {
      id: "b3",
      name: "Fitness Fever — Highland",
      location: "12 Kettlebell Road, Highland",
      image: branch3,
      phone: "+1 (555) 010-3333",
      prices: { basic: 42, standard: 62, premium: 95 },
    },
  ],
  accounts: [
    {
      id: "admin1",
      name: "Alex Carter",
      email: "admin@fitnessfever.com",
      password: "admin123",
      role: "admin",
      branchId: "b1",
      joinDate: daysAgo(900),
    },
    {
      id: "t1",
      name: "Marcus Steel",
      email: "trainer@fitnessfever.com",
      password: "trainer123",
      role: "trainer",
      branchId: "b1",
      salary: 2800,
      specialty: "Weight Lifting",
      joinDate: daysAgo(420),
    },
    {
      id: "t2",
      name: "Nina Vance",
      email: "nina@fitnessfever.com",
      password: "trainer123",
      role: "trainer",
      branchId: "b2",
      salary: 2600,
      specialty: "Cardio & HIIT",
      joinDate: daysAgo(300),
    },
    {
      id: "t3",
      name: "Leo Park",
      email: "leo@fitnessfever.com",
      password: "trainer123",
      role: "trainer",
      branchId: "b3",
      salary: 2700,
      specialty: "Functional Training",
      joinDate: daysAgo(210),
    },
    {
      id: "u1",
      name: "Jordan Lee",
      email: "user@fitnessfever.com",
      password: "user123",
      role: "user",
      branchId: "b1",
      trainingType: "both",
      trainerRequired: true,
      trainerId: "t1",
      level: "beginner",
      plan: "premium",
      joinDate: daysAgo(40),
      planExpiry: daysAhead(8),
      paid: true,
    },
    {
      id: "u2",
      name: "Sam Rivers",
      email: "sam@fitnessfever.com",
      password: "user123",
      role: "user",
      branchId: "b2",
      trainingType: "cardio",
      trainerRequired: false,
      level: "pro",
      plan: "standard",
      joinDate: daysAgo(120),
      planExpiry: daysAhead(45),
      paid: true,
    },
  ],
  payments: [
    { id: "p1", userId: "u1", userName: "Jordan Lee", branchId: "b1", amount: 89, date: daysAgo(40), method: "Card", description: "Premium membership" },
    { id: "p2", userId: "u2", userName: "Sam Rivers", branchId: "b2", amount: 55, date: daysAgo(30), method: "Card", description: "Standard membership" },
    { id: "p3", userId: "u2", userName: "Sam Rivers", branchId: "b2", amount: 55, date: daysAgo(120), method: "UPI", description: "Standard membership" },
  ],
  finances: [
    { id: "f1", branchId: "b1", type: "income", category: "Memberships", amount: 8400, date: daysAgo(20), note: "Monthly memberships" },
    { id: "f2", branchId: "b1", type: "expense", category: "Rent", amount: 3200, date: daysAgo(18), note: "Facility rent" },
    { id: "f3", branchId: "b2", type: "income", category: "Memberships", amount: 6100, date: daysAgo(15), note: "Monthly memberships" },
    { id: "f4", branchId: "b2", type: "expense", category: "Equipment", amount: 1500, date: daysAgo(10), note: "New treadmills" },
    { id: "f5", branchId: "b3", type: "income", category: "Memberships", amount: 5200, date: daysAgo(12), note: "Monthly memberships" },
    { id: "f6", branchId: "b3", type: "expense", category: "Utilities", amount: 800, date: daysAgo(8), note: "Electricity" },
  ],
  salaries: [
    { id: "s1", trainerId: "t1", trainerName: "Marcus Steel", branchId: "b1", amount: 2800, date: daysAgo(30) },
    { id: "s2", trainerId: "t2", trainerName: "Nina Vance", branchId: "b2", amount: 2600, date: daysAgo(28) },
  ],
  workouts: [
    { id: "w1", userId: "u1", date: daysAgo(2), category: "weight", name: "Bench Press", reps: 10, sets: 4, weight: 60 },
    { id: "w2", userId: "u1", date: daysAgo(2), category: "cardio", name: "Treadmill Run", duration: 25 },
    { id: "w3", userId: "u1", date: daysAgo(1), category: "weight", name: "Deadlift", reps: 6, sets: 4, weight: 90 },
  ],
  metrics: [
    { id: "m1", userId: "u1", date: daysAgo(30), weight: 82, height: 178 },
    { id: "m2", userId: "u1", date: daysAgo(15), weight: 80.5, height: 178 },
    { id: "m3", userId: "u1", date: daysAgo(2), weight: 79, height: 178, note: "Feeling stronger" },
  ],
  notifications: [
    { id: "n1", userId: "u1", title: "Plan renewal soon", message: "Your Premium plan expires in 8 days. Renew to keep training.", date: daysAgo(0), read: false, type: "warning" },
    { id: "n2", userId: "u1", title: "New workout assigned", message: "Marcus added a new leg-day routine for you.", date: daysAgo(1), read: false, type: "info" },
    { id: "n3", userId: "u1", title: "Payment received", message: "We received your premium membership payment. Welcome!", date: daysAgo(40), read: true, type: "success" },
  ],
  messages: [
    { id: "c1", from: "u1", to: "t1", text: "Hi Marcus, can we adjust my leg day?", date: daysAgo(1) },
    { id: "c2", from: "t1", to: "u1", text: "Sure Jordan! Let's add squats and lunges.", date: daysAgo(1) },
  ],
  queries: [],
};