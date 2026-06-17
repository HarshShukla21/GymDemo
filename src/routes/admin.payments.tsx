import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Panel } from "@/components/dash-ui";
import { useStore, fmt, branchName } from "@/lib/store";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/admin/payments")({ component: AdminPayments });

function AdminPayments() {
  const { data } = useStore();
  const [branch, setBranch] = useState("all");
  const rows = data.payments.filter((p) => branch === "all" || p.branchId === branch);
  const total = rows.reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <Panel title="Membership Payments" action={
        <Select value={branch} onValueChange={setBranch}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All branches</SelectItem>
            {data.branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
          </SelectContent>
        </Select>
      }>
        <p className="mb-4 text-sm text-muted-foreground">Total collected: <span className="font-bold text-primary">{fmt(total)}</span></p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-4">Member</th><th className="py-2 pr-4">Branch</th>
                <th className="py-2 pr-4">Description</th><th className="py-2 pr-4">Method</th>
                <th className="py-2 pr-4">Date</th><th className="py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-medium">{p.userName}</td>
                  <td className="py-3 pr-4">{branchName(data, p.branchId)}</td>
                  <td className="py-3 pr-4 capitalize">{p.description}</td>
                  <td className="py-3 pr-4">{p.method}</td>
                  <td className="py-3 pr-4">{p.date}</td>
                  <td className="py-3 font-semibold text-primary">{fmt(p.amount)}</td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-muted-foreground">No payments found.</td></tr>}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}