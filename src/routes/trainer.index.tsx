import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, DollarSign, Wallet, Users } from "lucide-react";
import { StatCard, Panel } from "@/components/dash-ui";
import { useStore, fmt, branchName } from "@/lib/store";

export const Route = createFileRoute("/trainer/")({ component: TrainerOverview });

function TrainerOverview() {
  const { data, currentUser } = useStore();
  if (!currentUser) return null;
  const paid = data.salaries.filter((s) => s.trainerId === currentUser.id);
  const totalPaid = paid.reduce((s, p) => s + p.amount, 0);
  const months = Math.max(1, Math.round((Date.now() - new Date(currentUser.joinDate).getTime()) / (30 * 86400000)));
  const owed = months * (currentUser.salary ?? 0);
  const remaining = Math.max(0, owed - totalPaid);
  const clients = data.accounts.filter((a) => a.role === "user" && a.trainerId === currentUser.id);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Joined On" value={currentUser.joinDate} icon={CalendarDays} />
        <StatCard label="Monthly Salary" value={fmt(currentUser.salary ?? 0)} icon={DollarSign} accent />
        <StatCard label="Received to Date" value={fmt(totalPaid)} icon={Wallet} />
        <StatCard label="Pending from Admin" value={fmt(remaining)} icon={Users} accent />
      </div>
      <Panel title="Salary Payments Received">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-muted-foreground">
            <th className="py-2 pr-4">Date</th><th className="py-2 pr-4">Branch</th><th className="py-2">Amount</th></tr></thead>
          <tbody>
            {paid.map((p) => (
              <tr key={p.id} className="border-b border-border/50">
                <td className="py-3 pr-4">{p.date}</td><td className="py-3 pr-4">{branchName(data, p.branchId)}</td>
                <td className="py-3 font-semibold text-primary">{fmt(p.amount)}</td>
              </tr>
            ))}
            {paid.length === 0 && <tr><td colSpan={3} className="py-6 text-center text-muted-foreground">No salary payments yet.</td></tr>}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}