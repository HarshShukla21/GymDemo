import { createFileRoute } from "@tanstack/react-router";
import { Users, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { StatCard, Panel } from "@/components/dash-ui";
import { useStore, fmt } from "@/lib/store";

export const Route = createFileRoute("/admin/")({ component: AdminOverview });

function AdminOverview() {
  const { data } = useStore();
  const members = data.accounts.filter((a) => a.role === "user");
  const income = data.finances.filter((f) => f.type === "income").reduce((s, f) => s + f.amount, 0)
    + data.payments.reduce((s, p) => s + p.amount, 0);
  const expense = data.finances.filter((f) => f.type === "expense").reduce((s, f) => s + f.amount, 0)
    + data.salaries.reduce((s, p) => s + p.amount, 0);
  const net = income - expense;

  const branchRows = data.branches.map((b) => {
    const inc = data.finances.filter((f) => f.branchId === b.id && f.type === "income").reduce((s, f) => s + f.amount, 0)
      + data.payments.filter((p) => p.branchId === b.id).reduce((s, p) => s + p.amount, 0);
    const exp = data.finances.filter((f) => f.branchId === b.id && f.type === "expense").reduce((s, f) => s + f.amount, 0)
      + data.salaries.filter((s) => s.branchId === b.id).reduce((acc, s) => acc + s.amount, 0);
    const mem = members.filter((m) => m.branchId === b.id).length;
    return { b, inc, exp, mem, net: inc - exp };
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Members" value={String(members.length)} icon={Users} accent />
        <StatCard label="Total Income" value={fmt(income)} icon={TrendingUp} />
        <StatCard label="Total Expenses" value={fmt(expense)} icon={TrendingDown} />
        <StatCard label="Net Profit" value={fmt(net)} icon={Wallet} accent />
      </div>

      <Panel title="Branch-wise Performance">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-4">Branch</th>
                <th className="py-2 pr-4">Members</th>
                <th className="py-2 pr-4">Income</th>
                <th className="py-2 pr-4">Expenses</th>
                <th className="py-2">Net</th>
              </tr>
            </thead>
            <tbody>
              {branchRows.map(({ b, inc, exp, mem, net }) => (
                <tr key={b.id} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-medium">{b.name}</td>
                  <td className="py-3 pr-4">{mem}</td>
                  <td className="py-3 pr-4 text-primary">{fmt(inc)}</td>
                  <td className="py-3 pr-4">{fmt(exp)}</td>
                  <td className={`py-3 font-semibold ${net >= 0 ? "text-primary" : "text-destructive"}`}>{fmt(net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}