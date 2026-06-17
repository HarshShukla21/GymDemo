import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Panel } from "@/components/dash-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/user/workouts")({ component: UserWorkouts });

function UserWorkouts() {
  const { data, currentUser, addWorkout } = useStore();
  const [cat, setCat] = useState<"weight" | "cardio">("weight");
  const [f, setF] = useState({ name: "", reps: "", sets: "", weight: "", duration: "" });
  if (!currentUser) return null;
  const workouts = data.workouts.filter((w) => w.userId === currentUser.id);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name) { toast.error("Enter an exercise name."); return; }
    addWorkout({
      userId: currentUser.id, date: new Date().toISOString().slice(0, 10), category: cat, name: f.name,
      reps: cat === "weight" ? Number(f.reps) || undefined : undefined,
      sets: cat === "weight" ? Number(f.sets) || undefined : undefined,
      weight: cat === "weight" ? Number(f.weight) || undefined : undefined,
      duration: cat === "cardio" ? Number(f.duration) || undefined : undefined,
    });
    toast.success("Workout logged.");
    setF({ name: "", reps: "", sets: "", weight: "", duration: "" });
  };

  return (
    <div className="space-y-6">
      <Panel title="Log a Workout">
        <form onSubmit={add} className="space-y-3">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1"><Label>Type</Label>
              <Select value={cat} onValueChange={(v) => setCat(v as "weight" | "cardio")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="weight">Weight Training</SelectItem><SelectItem value="cardio">Cardio</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><Label>Exercise</Label><Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder={cat === "weight" ? "Bench Press" : "Treadmill"} /></div>
          </div>
          {cat === "weight" ? (
            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1"><Label>Reps</Label><Input type="number" value={f.reps} onChange={(e) => setF({ ...f, reps: e.target.value })} /></div>
              <div className="space-y-1"><Label>Sets</Label><Input type="number" value={f.sets} onChange={(e) => setF({ ...f, sets: e.target.value })} /></div>
              <div className="space-y-1"><Label>Weight (kg)</Label><Input type="number" value={f.weight} onChange={(e) => setF({ ...f, weight: e.target.value })} /></div>
            </div>
          ) : (
            <div className="space-y-1"><Label>Duration (min)</Label><Input type="number" value={f.duration} onChange={(e) => setF({ ...f, duration: e.target.value })} /></div>
          )}
          <Button type="submit"><Plus className="mr-1 h-4 w-4" /> Add Workout</Button>
        </form>
      </Panel>
      <Panel title="Workout History">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-muted-foreground">
            <th className="py-2 pr-4">Date</th><th className="py-2 pr-4">Type</th><th className="py-2 pr-4">Exercise</th><th className="py-2">Details</th></tr></thead>
          <tbody>
            {workouts.map((w) => (
              <tr key={w.id} className="border-b border-border/50">
                <td className="py-3 pr-4">{w.date}</td>
                <td className="py-3 pr-4"><Badge variant="secondary">{w.category}</Badge></td>
                <td className="py-3 pr-4 font-medium">{w.name}</td>
                <td className="py-3 text-muted-foreground">{w.category === "weight" ? `${w.sets ?? "-"} sets × ${w.reps ?? "-"} reps @ ${w.weight ?? "-"} kg` : `${w.duration ?? "-"} min`}</td>
              </tr>
            ))}
            {workouts.length === 0 && <tr><td colSpan={4} className="py-6 text-center text-muted-foreground">No workouts logged yet.</td></tr>}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}