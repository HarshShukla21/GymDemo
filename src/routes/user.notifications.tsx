import { createFileRoute } from "@tanstack/react-router";
import { Bell, AlertTriangle, CheckCircle, Info } from "lucide-react";
import { Panel } from "@/components/dash-ui";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/user/notifications")({ component: UserNotifications });

function UserNotifications() {
  const { data, currentUser, markNotificationRead } = useStore();
  if (!currentUser) return null;
  const notes = data.notifications.filter((n) => n.userId === currentUser.id);
  const icon = (t: string) => t === "warning" ? AlertTriangle : t === "success" ? CheckCircle : Info;

  return (
    <Panel title="Notifications">
      <div className="space-y-3">
        {notes.map((n) => {
          const Icon = icon(n.type);
          return (
            <div key={n.id} className={`flex items-start gap-3 rounded-lg border border-border p-4 ${n.read ? "opacity-60" : "bg-secondary/30"}`}>
              <Icon className="mt-0.5 h-5 w-5 text-primary" />
              <div className="flex-1">
                <p className="font-medium">{n.title}</p>
                <p className="text-sm text-muted-foreground">{n.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{new Date(n.date).toLocaleDateString()}</p>
              </div>
              {!n.read && <Button size="sm" variant="ghost" onClick={() => markNotificationRead(n.id)}>Mark read</Button>}
            </div>
          );
        })}
        {notes.length === 0 && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Bell className="h-4 w-4" /> No notifications.</p>}
      </div>
    </Panel>
  );
}