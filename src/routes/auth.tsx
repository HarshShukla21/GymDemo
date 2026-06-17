import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CreditCard, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useStore, fmt } from "@/lib/store";
import type { Level, TrainingType } from "@/lib/types";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>) => ({
    mode: s.mode === "register" ? "register" : "login",
  }),
  component: AuthPage,
});

const dashPath = (role: string) => (role === "admin" ? "/admin" : role === "trainer" ? "/trainer" : "/user");

function AuthPage() {
  const { mode } = Route.useSearch();
  const navigate = useNavigate();
  const { login } = useStore();

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-card p-12 lg:flex">
        <Link to="/"><Logo /></Link>
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight">
            Your strongest self<br /><span className="text-primary">starts here.</span>
          </h2>
          <p className="mt-4 max-w-sm text-muted-foreground">
            Join Fitness Fever and unlock workouts, trainers, progress tracking and more.
          </p>
        </div>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Fitness Fever</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          {mode === "login"
            ? <LoginForm onLogin={login} navigate={navigate} />
            : <RegisterFlow navigate={navigate} />}
        </div>
      </div>
    </div>
  );
}

function LoginForm({ onLogin, navigate }: { onLogin: ReturnType<typeof useStore>["login"]; navigate: ReturnType<typeof useNavigate> }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = onLogin(email, password);
    if (u) {
      toast.success(`Welcome back, ${u.name.split(" ")[0]}!`);
      navigate({ to: dashPath(u.role) });
    } else {
      toast.error("Invalid email or password.");
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 text-sm text-muted-foreground">Log in to your Fitness Fever account.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <Button type="submit" className="w-full">Log In</Button>
      </form>
      <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
        <p className="font-semibold text-foreground">Demo accounts</p>
        <p className="mt-1">Admin: admin@fitnessfever.com / admin123</p>
        <p>Trainer: trainer@fitnessfever.com / trainer123</p>
        <p>User: user@fitnessfever.com / user123</p>
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New here? <Link to="/auth" search={{ mode: "register" }} className="text-primary hover:underline">Create an account</Link>
      </p>
    </div>
  );
}

function RegisterFlow({ navigate }: { navigate: ReturnType<typeof useNavigate> }) {
  const { data, register, addPayment, addNotification } = useStore();
  const [step, setStep] = useState(1);
  const [f, setF] = useState({
    name: "", email: "", password: "",
    branchId: "b1",
    trainingType: "both" as TrainingType,
    trainerRequired: "no",
    trainerId: "",
    level: "beginner" as Level,
    plan: "standard" as "basic" | "standard" | "premium",
  });

  const branch = data.branches.find((b) => b.id === f.branchId)!;
  const branchTrainers = data.accounts.filter((a) => a.role === "trainer" && a.branchId === f.branchId);
  const trainerFee = f.trainerRequired === "yes" ? 20 : 0;
  const total = branch.prices[f.plan] + trainerFee;

  const next = () => {
    if (step === 1 && (!f.name || !f.email || !f.password)) {
      toast.error("Fill in your details to continue."); return;
    }
    setStep((s) => s + 1);
  };

  const pay = () => {
    const expiry = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
    const acc = register({
      name: f.name, email: f.email, password: f.password, role: "user",
      branchId: f.branchId, trainingType: f.trainingType,
      trainerRequired: f.trainerRequired === "yes",
      trainerId: f.trainerRequired === "yes" ? (f.trainerId || branchTrainers[0]?.id) : undefined,
      level: f.level, plan: f.plan, paid: true, planExpiry: expiry,
    });
    addPayment({
      userId: acc.id, userName: acc.name, branchId: acc.branchId,
      amount: total, date: new Date().toISOString().slice(0, 10),
      method: "Card (demo)", description: `${f.plan} membership`,
    });
    addNotification({ userId: acc.id, title: "Welcome to Fitness Fever!", message: "Your membership is active. Let's get training!", type: "success" });
    toast.success("Payment successful — welcome aboard! 🎉");
    navigate({ to: dashPath(acc.role) });
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Join Fitness Fever</h1>
      <div className="mt-4 flex gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? "bg-primary" : "bg-secondary"}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="mt-6 space-y-4">
          <div className="space-y-2"><Label>Full name</Label>
            <Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Your name" /></div>
          <div className="space-y-2"><Label>Email</Label>
            <Input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="you@email.com" /></div>
          <div className="space-y-2"><Label>Password</Label>
            <Input type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} placeholder="Create a password" /></div>
          <Button className="w-full" onClick={next}>Continue</Button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 space-y-4">
          <div className="space-y-2"><Label>Branch</Label>
            <Select value={f.branchId} onValueChange={(v) => setF({ ...f, branchId: v, trainerId: "" })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{data.branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Training type</Label>
            <Select value={f.trainingType} onValueChange={(v) => setF({ ...f, trainingType: v as TrainingType })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="weight">Weight Lifting</SelectItem>
                <SelectItem value="cardio">Cardio</SelectItem>
                <SelectItem value="both">Both</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Experience level</Label>
            <Select value={f.level} onValueChange={(v) => setF({ ...f, level: v as Level })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Personal trainer? (+$20/mo)</Label>
            <Select value={f.trainerRequired} onValueChange={(v) => setF({ ...f, trainerRequired: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="no">No, I'll train solo</SelectItem>
                <SelectItem value="yes">Yes, assign a trainer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {f.trainerRequired === "yes" && branchTrainers.length > 0 && (
            <div className="space-y-2"><Label>Choose trainer</Label>
              <Select value={f.trainerId || branchTrainers[0].id} onValueChange={(v) => setF({ ...f, trainerId: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{branchTrainers.map((t) => <SelectItem key={t.id} value={t.id}>{t.name} — {t.specialty}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          )}
          <div className="space-y-2"><Label>Plan</Label>
            <Select value={f.plan} onValueChange={(v) => setF({ ...f, plan: v as typeof f.plan })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Basic — {fmt(branch.prices.basic)}/mo</SelectItem>
                <SelectItem value="standard">Standard — {fmt(branch.prices.standard)}/mo</SelectItem>
                <SelectItem value="premium">Premium — {fmt(branch.prices.premium)}/mo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
            <Button className="flex-1" onClick={next}>Continue</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-6 space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="space-y-2 p-5 text-sm">
              <Row l="Branch" r={branch.name} />
              <Row l="Plan" r={`${f.plan[0].toUpperCase()}${f.plan.slice(1)}`} />
              <Row l="Training" r={f.trainingType} />
              <Row l="Level" r={f.level} />
              <Row l="Trainer" r={f.trainerRequired === "yes" ? "Yes (+$20)" : "No"} />
              <div className="my-2 border-t border-border" />
              <div className="flex justify-between text-base font-bold"><span>Total / month</span><span className="text-primary">{fmt(total)}</span></div>
            </CardContent>
          </Card>
          <div className="space-y-2"><Label>Card number (demo)</Label>
            <Input placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" /></div>
          <div className="grid grid-cols-2 gap-2">
            <Input placeholder="MM/YY" defaultValue="12/28" />
            <Input placeholder="CVC" defaultValue="123" />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Back</Button>
            <Button className="flex-1" onClick={pay}><CreditCard className="mr-2 h-4 w-4" /> Pay {fmt(total)}</Button>
          </div>
          <p className="text-center text-xs text-muted-foreground">Demo only — no real charge is made.</p>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already a member? <Link to="/auth" search={{ mode: "login" }} className="text-primary hover:underline">Log in</Link>
      </p>
    </div>
  );
}

function Row({ l, r }: { l: string; r: string }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{l}</span><span className="font-medium capitalize">{r}</span></div>;
}