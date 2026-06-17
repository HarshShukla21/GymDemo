import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, DollarSign } from "lucide-react";
import { Panel } from "@/components/dash-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useStore, fmt, branchName } from "@/lib/store";

export const Route = createFileRoute("/admin/trainers")({ component: AdminTrainers });

function AdminTrainers() {
  const { data, addTrainer, addSalary } = useStore();
  const trainers = data.accounts.filter((a) => a.role === "trainer");
  const [t, setT] = useState({ name: "", email: "", password: "trainer123", branchId: "b1", specialty: "", salary: "" });

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    if (!t.name || !t.email || !t.salary) { toast.error("Fill name, email and salary."); return; }
    addTrainer({ name: t.name, email: t.email, password: t.password, branchId: t.branchId, specialty: t.specialty, salary: Number(t.salary) });
    toast.success("Trainer added.");
    setT({ name: "", email: "", password: "trainer123", branchId: "b1", specialty: "", salary: "" });
  };

  const paySalary = (id: string, name: string, branchId: string, amount: number) => {
    addSalary({ trainerId: id, trainerName: name, branchId, amount, date: new Date().toISOString().slice(0, 10) });
    toast.success(`Salary of ${fmt(amount)} paid to ${name}.`);
  };

  return (
    <div className="space-y-6">
      <Panel title="Add Trainer">
        <form onSubmit={create} className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1"><Label>Name</Label><Input value={t.name} onChange={(e) => setT({ ...t, name: e.target.value })} /></div>
          <div className="space-y-1"><Label>Email</Label><Input type="email" value={t.email} onChange={(e) => setT({ ...t, email: e.target.value })} /></div>
          <div className="space-y-1"><Label>Specialty</Label><Input value={t.specialty} onChange={(e) => setT({ ...t, specialty: e.target.value })} placeholder="Weight Lifting" /></div>
          <div className="space-y-1"><Label>Branch</Label>
            <Select value={t.branchId} onValueChange={(v) => setT({ ...t, branchId: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{data.branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Monthly salary</Label><Input type="number" value={t.salary} onChange={(e) => setT({ ...t, salary: e.target.value })} /></div>
          <div className="flex items-end"><Button type="submit" className="w-full"><Plus className="mr-1 h-4 w-4" /> Add Trainer</Button></div>
        </form>
      </Panel>

      <Panel title="Trainers & Salaries">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Branch</th><th className="py-2 pr-4">Specialty</th>
              <th className="py-2 pr-4">Salary</th><th className="py-2 pr-4">Paid to date</th><th className="py-2">Action</th></tr></thead>
            <tbody>
              {trainers.map((tr) => {
                const paid = data.salaries.filter((s) => s.trainerId === tr.id).reduce((s, p) => s + p.amount, 0);
                return (
                  <tr key={tr.id} className="border-b border-border/50">
                    <td className="py-3 pr-4 font-medium">{tr.name}</td>
                    <td className="py-3 pr-4">{branchName(data, tr.branchId)}</td>
                    <td className="py-3 pr-4">{tr.specialty}</td>
                    <td className="py-3 pr-4">{fmt(tr.salary ?? 0)}</td>
                    <td className="py-3 pr-4 text-primary">{fmt(paid)}</td>
                    <td className="py-3">
                      <Button size="sm" variant="outline" onClick={() => paySalary(tr.id, tr.name, tr.branchId, tr.salary ?? 0)}>
                        <DollarSign className="mr-1 h-4 w-4" /> Pay salary
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Salary Payment History">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-2 pr-4">Date</th><th className="py-2 pr-4">Trainer</th><th className="py-2 pr-4">Branch</th><th className="py-2">Amount</th></tr></thead>
            <tbody>
              {data.salaries.map((s) => (
                <tr key={s.id} className="border-b border-border/50">
                  <td className="py-3 pr-4">{s.date}</td><td className="py-3 pr-4 font-medium">{s.trainerName}</td>
                  <td className="py-3 pr-4">{branchName(data, s.branchId)}</td><td className="py-3 font-semibold text-primary">{fmt(s.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}