import { createFileRoute } from "@tanstack/react-router";
import { Chat } from "@/components/Chat";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/trainer/chat")({ component: TrainerChat });

function TrainerChat() {
  const { data, currentUser } = useStore();
  if (!currentUser) return null;
  const clients = data.accounts.filter((a) => a.role === "user" && a.trainerId === currentUser.id);
  return <Chat me={currentUser} contacts={clients} emptyText="No clients to chat with yet." />;
}