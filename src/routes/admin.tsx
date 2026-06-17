import { createFileRoute, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, CreditCard, Users, Wallet, Dumbbell } from "lucide-react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Payments", to: "/admin/payments", icon: CreditCard },
  { label: "Members", to: "/admin/members", icon: Users },
  { label: "Finances", to: "/admin/finances", icon: Wallet },
  { label: "Trainers", to: "/admin/trainers", icon: Dumbbell },
];

export const Route = createFileRoute("/admin")({ component: AdminLayout });

function AdminLayout() {
  return (
    <DashboardShell role="admin" nav={nav} title="Admin Console">
      <Outlet />
    </DashboardShell>
  );
}