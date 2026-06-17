import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CreditCard, Dumbbell, Activity } from "lucide-react";
import { StatCard, Panel } from "@/components/dash-ui";
import { Button } from "@/components/ui/button";
import { useStore, fmt, branchName } from "@/lib/store";

export const Route = createFileRoute("/user/")({ component: UserOverview });

function UserOverview() {
  const { data, currentUser } = useStore();
  if (!currentUser) return null;
  const workouts = data.workouts.filter((w) => w.userId === currentUser.id);
  const latest = data.metrics.filter((m) => m.userId === currentUser.id).slice(-1)[0];
  const trainer = data.accounts.find((a) => a.id === currentUser.trainerId);
  const daysLeft = currentUser.planExpiry
    ? Math.ceil((new Date(currentUser.planExpiry).getTime() - Date.now()) / 86400000) : 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Branch" value={branchName(data, currentUser.branchId).replace("Fitness Fever — ", "")} icon={CalendarDays} />
        <StatCard label="Plan" value={(currentUser.plan ?? "—").toUpperCase()} icon={CreditCard} accent />
        <StatCard label="Workouts Logged" value={String(workouts.length)} icon={Dumbbell} />
        <StatCard label="Current Weight" value={latest ? `${latest.weight} kg` : "—"} icon={Activity} accent />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Membership">
          <div className="space-y-2 text-sm">
            <Row l="Joined" r={currentUser.joinDate} />
            <Row l="Training type" r={currentUser.trainingType ?? "—"} />
            <Row l="Level" r={currentUser.level ?? "—"} />
            <Row l="Trainer" r={trainer ? trainer.name : "Self-guided"} />
            <Row l="Plan expires" r={`${currentUser.planExpiry ?? "—"} (${daysLeft} days)`} />
          </div>
          {daysLeft <= 10 && (
            <Button className="mt-4 w-full">Renew Plan</Button>
          )}
        </Panel>
        <Panel title="Quick Actions">
          <div className="grid grid-cols-2 gap-3">
            <Button asChild variant="outline"><Link to="/user/workouts">Log Workout</Link></Button>
            <Button asChild variant="outline"><Link to="/user/progress">Add Weight</Link></Button>
            <Button asChild variant="outline"><Link to="/user/invoices">View Invoices</Link></Button>
            <Button asChild variant="outline"><Link to="/user/chat">Message Trainer</Link></Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Row({ l, r }: { l: string; r: string }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{l}</span><span className="font-medium capitalize">{r}</span></div>;
}