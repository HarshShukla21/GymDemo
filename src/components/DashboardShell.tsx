import { useEffect, useState, type ComponentType } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { LogOut, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";

export interface NavItem { label: string; to: string; icon: ComponentType<{ className?: string }> }

export function DashboardShell({
  role, nav, children, title,
}: { role: Role; nav: NavItem[]; children: React.ReactNode; title: string }) {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (currentUser === null) return; // wait for hydration handled below
  }, [currentUser]);

  useEffect(() => {
    // redirect if not authorized (after store hydration)
    const t = setTimeout(() => {
      if (!currentUser) navigate({ to: "/auth", search: { mode: "login" } });
      else if (currentUser.role !== role) navigate({ to: dash(currentUser.role) });
    }, 50);
    return () => clearTimeout(t);
  }, [currentUser, role, navigate]);

  if (!currentUser || currentUser.role !== role) {
    return <div className="grid min-h-screen place-items-center text-muted-foreground">Loading…</div>;
  }

  const doLogout = () => { logout(); navigate({ to: "/" }); };

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-sidebar-border bg-sidebar transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          <Link to="/"><Logo /></Link>
          <button className="lg:hidden" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
        </div>
        <nav className="space-y-1 p-3">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}>
                <item.icon className="h-4 w-4" /> {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute inset-x-0 bottom-0 border-t border-sidebar-border p-3">
          <div className="mb-2 px-2 text-xs text-muted-foreground">
            <p className="font-semibold text-sidebar-foreground">{currentUser.name}</p>
            <p className="capitalize">{currentUser.role}</p>
          </div>
          <Button variant="outline" size="sm" className="w-full" onClick={doLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Log out
          </Button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center gap-3 border-b border-border px-4 lg:px-8">
          <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          <h1 className="font-display text-xl font-bold">{title}</h1>
        </header>
        <main className="flex-1 overflow-x-hidden p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function dash(role: Role) { return role === "admin" ? "/admin" : role === "trainer" ? "/trainer" : "/user"; }