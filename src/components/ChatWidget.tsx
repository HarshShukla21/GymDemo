import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface Msg { from: "bot" | "me"; text: string }

const answer = (q: string): string => {
  const t = q.toLowerCase();
  if (t.includes("price") || t.includes("cost") || t.includes("fee"))
    return "Memberships start at $35/mo. See the Pricing section for Basic, Standard & Premium plans at each branch.";
  if (t.includes("location") || t.includes("branch") || t.includes("where"))
    return "We have 3 branches: Downtown, Riverside and Highland. Scroll to the Branches section for addresses.";
  if (t.includes("trainer") || t.includes("coach"))
    return "Yes! Personal trainers are available for weight lifting, cardio and functional training. Add one during registration.";
  if (t.includes("hour") || t.includes("time") || t.includes("open"))
    return "All branches are open Mon–Sat 5:00 AM – 11:00 PM and Sun 7:00 AM – 9:00 PM.";
  if (t.includes("join") || t.includes("sign") || t.includes("register"))
    return "Click 'Join Now' at the top to register, pick a branch, training type and plan.";
  return "Thanks for your message! For anything specific, use the contact form below or call your nearest branch — our team replies fast.";
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi! 👋 I'm the Fitness Fever assistant. Ask me about prices, branches, trainers or hours." },
  ]);

  const send = () => {
    if (!input.trim()) return;
    const q = input.trim();
    setMsgs((m) => [...m, { from: "me", text: q }, { from: "bot", text: answer(q) }]);
    setInput("");
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[26rem] w-80 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between border-b border-border bg-primary px-4 py-3 text-primary-foreground">
            <span className="font-display font-semibold">Quick Help</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X className="h-4 w-4" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "me" ? "text-right" : "text-left"}>
                <span
                  className={`inline-block max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                    m.from === "me" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {m.text}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-2 border-t border-border p-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a question..."
            />
            <Button size="icon" onClick={send} aria-label="Send"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-105"
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}