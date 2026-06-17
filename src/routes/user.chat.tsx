import { createFileRoute } from "@tanstack/react-router";
import { Chat } from "@/components/Chat";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/user/chat")({ component: UserChat });

function UserChat() {
  const { data, currentUser } = useStore();
  if (!currentUser) return null;
  const trainers = data.accounts.filter((a) => a.role === "trainer" &&
    (a.id === currentUser.trainerId || a.branchId === currentUser.branchId));
  return <Chat me={currentUser} contacts={trainers} emptyText="No trainers available to chat with." />;
}