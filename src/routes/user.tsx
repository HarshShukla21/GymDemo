import { createFileRoute, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, Dumbbell, LineChart, Bell, FileText, MessageSquare } from "lucide-react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", to: "/user", icon: LayoutDashboard },
  { label: "Workouts", to: "/user/workouts", icon: Dumbbell },
  { label: "Progress", to: "/user/progress", icon: LineChart },
  { label: "Notifications", to: "/user/notifications", icon: Bell },
  { label: "Invoices", to: "/user/invoices", icon: FileText },
  { label: "Messages", to: "/user/chat", icon: MessageSquare },
];

export const Route = createFileRoute("/user")({ component: UserLayout });

function UserLayout() {
  return (
    <DashboardShell role="user" nav={nav} title="Member Dashboard">
      <Outlet />
    </DashboardShell>
  );
}