import { createFileRoute, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, MessageSquare, Users } from "lucide-react";
import { DashboardShell, type NavItem } from "@/components/DashboardShell";

const nav: NavItem[] = [
  { label: "Overview", to: "/trainer", icon: LayoutDashboard },
  { label: "My Clients", to: "/trainer/clients", icon: Users },
  { label: "Messages", to: "/trainer/chat", icon: MessageSquare },
];

export const Route = createFileRoute("/trainer")({ component: TrainerLayout });

function TrainerLayout() {
  return (
    <DashboardShell role="trainer" nav={nav} title="Trainer Portal">
      <Outlet />
    </DashboardShell>
  );
}