import type { ComponentType, ReactNode } from "react";
import { Card, CardContent } from "./ui/card";

export function StatCard({ label, value, icon: Icon, accent }: {
  label: string; value: string; icon: ComponentType<{ className?: string }>; accent?: boolean;
}) {
  return (
    <Card className="border-border bg-card">
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className={`mt-1 font-display text-2xl font-bold ${accent ? "text-primary" : ""}`}>{value}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/15 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}

export function Panel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">{title}</h2>
          {action}
        </div>
        {children}
      </CardContent>
    </Card>
  );
}