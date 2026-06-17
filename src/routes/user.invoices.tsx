import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { Panel } from "@/components/dash-ui";
import { useStore, fmt, branchName } from "@/lib/store";

export const Route = createFileRoute("/user/invoices")({ component: UserInvoices });

function UserInvoices() {
  const { data, currentUser } = useStore();
  if (!currentUser) return null;
  const invoices = data.payments.filter((p) => p.userId === currentUser.id);

  return (
    <div className="space-y-4">
      {invoices.map((p) => (
        <Panel key={p.id} title={`Invoice #${p.id.toUpperCase()}`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1 text-sm">
              <p className="text-muted-foreground">Billed to</p>
              <p className="font-medium">{p.userName}</p>
              <p className="text-muted-foreground">{branchName(data, p.branchId)}</p>
              <p className="text-muted-foreground">Date: {p.date} · {p.method}</p>
            </div>
            <div className="text-right">
              <p className="text-sm capitalize text-muted-foreground">{p.description}</p>
              <p className="font-display text-2xl font-bold text-primary">{fmt(p.amount)}</p>
              <span className="text-xs text-primary">PAID</span>
            </div>
          </div>
        </Panel>
      ))}
      {invoices.length === 0 && <Panel title="Invoices"><p className="flex items-center gap-2 text-sm text-muted-foreground"><FileText className="h-4 w-4" /> No invoices yet.</p></Panel>}
    </div>
  );
}