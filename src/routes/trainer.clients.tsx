import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "@/components/dash-ui";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/trainer/clients")({ component: TrainerClients });

function TrainerClients() {
  const { data, currentUser } = useStore();
  if (!currentUser) return null;
  const clients = data.accounts.filter((a) => a.role === "user" && a.trainerId === currentUser.id);
  return (
    <Panel title="My Clients">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-border text-left text-muted-foreground">
          <th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Training</th><th className="py-2 pr-4">Level</th><th className="py-2">Status</th></tr></thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id} className="border-b border-border/50">
              <td className="py-3 pr-4 font-medium">{c.name}</td>
              <td className="py-3 pr-4 capitalize">{c.trainingType}</td>
              <td className="py-3 pr-4 capitalize">{c.level}</td>
              <td className="py-3"><Badge variant={c.paid ? "default" : "secondary"}>{c.paid ? "Active" : "Pending"}</Badge></td>
            </tr>
          ))}
          {clients.length === 0 && <tr><td colSpan={4} className="py-6 text-center text-muted-foreground">No clients assigned yet.</td></tr>}
        </tbody>
      </table>
    </Panel>
  );
}