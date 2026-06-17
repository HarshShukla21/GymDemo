import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Panel } from "./dash-ui";
import { useStore } from "@/lib/store";
import type { Account } from "@/lib/types";

export function Chat({ me, contacts, emptyText }: { me: Account; contacts: Account[]; emptyText: string }) {
  const { data, addMessage } = useStore();
  const [activeId, setActiveId] = useState(contacts[0]?.id ?? "");
  const [text, setText] = useState("");
  const thread = data.messages
    .filter((m) => (m.from === me.id && m.to === activeId) || (m.from === activeId && m.to === me.id))
    .sort((a, b) => a.date.localeCompare(b.date));

  const send = () => {
    if (!text.trim() || !activeId) return;
    addMessage({ from: me.id, to: activeId, text: text.trim() });
    setText("");
  };

  if (contacts.length === 0) return <Panel title="Messages"><p className="text-sm text-muted-foreground">{emptyText}</p></Panel>;

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <Panel title="Conversations">
        <div className="space-y-1">
          {contacts.map((c) => (
            <button key={c.id} onClick={() => setActiveId(c.id)}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${activeId === c.id ? "bg-secondary" : "hover:bg-secondary/50"}`}>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </span>
              <span className="truncate">{c.name}</span>
            </button>
          ))}
        </div>
      </Panel>
      <Panel title={contacts.find((c) => c.id === activeId)?.name ?? "Chat"}>
        <div className="flex h-80 flex-col">
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {thread.length === 0 && <p className="text-sm text-muted-foreground">No messages yet. Say hello!</p>}
            {thread.map((m) => (
              <div key={m.id} className={m.from === me.id ? "text-right" : "text-left"}>
                <span className={`inline-block max-w-[75%] rounded-lg px-3 py-2 text-sm ${m.from === me.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{m.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <Input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message…" />
            <Button size="icon" onClick={send}><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </Panel>
    </div>
  );
}