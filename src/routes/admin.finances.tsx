import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Panel, StatCard } from "@/components/dash-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useStore, fmt, branchName } from "@/lib/store";

export const Route = createFileRoute("/admin/finances")({ component: AdminFinances });

function AdminFinances() {
  const { data, addFinance } = useStore();
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ branchId: "b1", type: "income", category: "", amount: "", note: "" });

  const entries = data.finances.filter((f) => filter === "all" || f.branchId === filter);
  const income = entries.filter((e) => e.type === "income").reduce((s, e) => s + e.amount, 0);
  const expense = entries.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(form.amount);
    if (!form.category || !amt) { toast.error("Enter a category and amount."); return; }
    addFinance({
      branchId: form.branchId, type: form.type as "income" | "expense",
      category: form.category, amount: amt, note: form.note,
      date: new Date().toISOString().slice(0, 10),
    });
    toast.success(`${form.type === "income" ? "Income" : "Expense"} added.`);
    setForm({ ...form, category: "", amount: "", note: "" });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Income" value={fmt(income)} icon={TrendingUp} accent />
        <StatCard label="Expenses" value={fmt(expense)} icon={TrendingDown} />
        <StatCard label="Net" value={fmt(income - expense)} icon={Wallet} accent />
      </div>

      <Panel title="Record Income / Expense">
        <form onSubmit={add} className="grid gap-3 md:grid-cols-5">
          <div className="space-y-1"><Label>Branch</Label>
            <Select value={form.branchId} onValueChange={(v) => setForm({ ...form, branchId: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{data.branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Type</Label>
            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="income">Income</SelectItem><SelectItem value="expense">Expense</SelectItem></SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Category</Label>
            <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Rent, Equipment…" /></div>
          <div className="space-y-1"><Label>Amount</Label>
            <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" /></div>
          <div className="flex items-end"><Button type="submit" className="w-full"><Plus className="mr-1 h-4 w-4" /> Add</Button></div>
        </form>
      </Panel>

      <Panel title="Ledger" action={
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All branches</SelectItem>
            {data.branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
          </SelectContent>
        </Select>
      }>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-2 pr-4">Date</th><th className="py-2 pr-4">Branch</th><th className="py-2 pr-4">Category</th>
              <th className="py-2 pr-4">Type</th><th className="py-2">Amount</th></tr></thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id} className="border-b border-border/50">
                  <td className="py-3 pr-4">{e.date}</td>
                  <td className="py-3 pr-4">{branchName(data, e.branchId)}</td>
                  <td className="py-3 pr-4">{e.category}</td>
                  <td className="py-3 pr-4"><Badge variant={e.type === "income" ? "default" : "secondary"}>{e.type}</Badge></td>
                  <td className={`py-3 font-semibold ${e.type === "income" ? "text-primary" : "text-destructive"}`}>{fmt(e.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}