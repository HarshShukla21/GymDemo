import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Panel } from "@/components/dash-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/user/progress")({ component: UserProgress });

function UserProgress() {
  const { data, currentUser, addMetric } = useStore();
  const [f, setF] = useState({ weight: "", height: "", note: "" });
  if (!currentUser) return null;
  const metrics = data.metrics.filter((m) => m.userId === currentUser.id).slice().reverse();

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.weight || !f.height) { toast.error("Enter weight and height."); return; }
    addMetric({ userId: currentUser.id, date: new Date().toISOString().slice(0, 10), weight: Number(f.weight), height: Number(f.height), note: f.note });
    toast.success("Progress saved.");
    setF({ weight: "", height: "", note: "" });
  };

  return (
    <div className="space-y-6">
      <Panel title="Add Measurement">
        <form onSubmit={add} className="grid gap-3 md:grid-cols-4">
          <div className="space-y-1"><Label>Weight (kg)</Label><Input type="number" value={f.weight} onChange={(e) => setF({ ...f, weight: e.target.value })} /></div>
          <div className="space-y-1"><Label>Height (cm)</Label><Input type="number" value={f.height} onChange={(e) => setF({ ...f, height: e.target.value })} /></div>
          <div className="space-y-1"><Label>Note</Label><Input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="Optional" /></div>
          <div className="flex items-end"><Button type="submit" className="w-full"><Plus className="mr-1 h-4 w-4" /> Save</Button></div>
        </form>
      </Panel>
      <Panel title="Progress History">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-muted-foreground">
            <th className="py-2 pr-4">Date</th><th className="py-2 pr-4">Weight</th><th className="py-2 pr-4">Height</th><th className="py-2">Note</th></tr></thead>
          <tbody>
            {metrics.map((m) => (
              <tr key={m.id} className="border-b border-border/50">
                <td className="py-3 pr-4">{m.date}</td><td className="py-3 pr-4 font-medium">{m.weight} kg</td>
                <td className="py-3 pr-4">{m.height} cm</td><td className="py-3 text-muted-foreground">{m.note || "—"}</td>
              </tr>
            ))}
            {metrics.length === 0 && <tr><td colSpan={4} className="py-6 text-center text-muted-foreground">No measurements yet.</td></tr>}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}