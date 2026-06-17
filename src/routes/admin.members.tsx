import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Panel } from "@/components/dash-ui";
import { Badge } from "@/components/ui/badge";
import { useStore, branchName } from "@/lib/store";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/admin/members")({ component: AdminMembers });

function AdminMembers() {
  const { data } = useStore();
  const [branch, setBranch] = useState("all");
  const members = data.accounts.filter((a) => a.role === "user" && (branch === "all" || a.branchId === branch));

  return (
    <Panel title="Members" action={
      <Select value={branch} onValueChange={setBranch}>
        <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All branches</SelectItem>
          {data.branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
        </SelectContent>
      </Select>
    }>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Branch</th>
              <th className="py-2 pr-4">Training</th><th className="py-2 pr-4">Level</th>
              <th className="py-2 pr-4">Plan</th><th className="py-2 pr-4">Joined</th><th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id} className="border-b border-border/50">
                <td className="py-3 pr-4 font-medium">{m.name}</td>
                <td className="py-3 pr-4">{branchName(data, m.branchId)}</td>
                <td className="py-3 pr-4 capitalize">{m.trainingType}</td>
                <td className="py-3 pr-4 capitalize">{m.level}</td>
                <td className="py-3 pr-4 capitalize">{m.plan}</td>
                <td className="py-3 pr-4">{m.joinDate}</td>
                <td className="py-3"><Badge variant={m.paid ? "default" : "secondary"}>{m.paid ? "Active" : "Pending"}</Badge></td>
              </tr>
            ))}
            {members.length === 0 && <tr><td colSpan={7} className="py-6 text-center text-muted-foreground">No members.</td></tr>}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}