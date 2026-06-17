import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Activity, Dumbbell, HeartPulse, MapPin, Phone, Check, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SiteHeader } from "@/components/SiteHeader";
import { ChatWidget } from "@/components/ChatWidget";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useStore, fmt } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fitness Fever — Train Harder. Live Stronger." },
      { name: "description", content: "Join Fitness Fever across 3 branches. Weight lifting, cardio, expert trainers, and a full member platform." },
      { property: "og:title", content: "Fitness Fever Gym" },
      { property: "og:description", content: "Three branches. Expert trainers. Weight lifting, cardio and more." },
    ],
  }),
  component: Index,
});

const faqs = [
  { q: "What are your membership options?", a: "We offer Basic, Standard and Premium plans at every branch. Standard adds group classes; Premium includes a personal trainer and full facility access." },
  { q: "Do you provide personal trainers?", a: "Yes. You can add a certified trainer for weight lifting, cardio or functional training during registration." },
  { q: "Can I switch branches?", a: "Absolutely. Your membership works across all Fitness Fever branches subject to your plan." },
  { q: "Is there a beginner program?", a: "Definitely. Tell us you're a beginner at sign-up and your trainer will build a safe, progressive plan." },
  { q: "What are the opening hours?", a: "Mon–Sat 5:00 AM – 11:00 PM, Sun 7:00 AM – 9:00 PM across all branches." },
];

const features = [
  { icon: Dumbbell, title: "Weight Lifting", desc: "Free weights, machines and strength coaching for every level." },
  { icon: HeartPulse, title: "Cardio Zone", desc: "Treadmills, bikes and HIIT studios to torch calories." },
  { icon: Activity, title: "Personal Training", desc: "1-on-1 programs tracked in your member dashboard." },
];

function Index() {
  const { data, addQuery } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    addQuery(form);
    toast.success("Thanks! Your question has been sent. We'll reply soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="Athlete training at Fitness Fever" width={1600} height={1024}
          className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-24">
          <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            <Star className="h-4 w-4" /> 3 Branches · 5,000+ Members
          </span>
          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            TRAIN HARDER.<br />LIVE <span className="text-primary">STRONGER.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Fitness Fever is where serious goals meet world-class equipment, expert trainers and a community that pushes you forward.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/auth" search={{ mode: "register" }}>Become a Member</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#branches">Explore Branches</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-primary/15 text-primary">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Branches */}
      <section id="branches" className="border-y border-border bg-card/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="font-display text-4xl font-bold">Our <span className="text-primary">Branches</span></h2>
            <p className="mt-3 text-muted-foreground">Three premium locations. One membership family.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {data.branches.map((b) => (
              <Card key={b.id} className="overflow-hidden border-border bg-card">
                <img src={b.image} alt={b.name} width={800} height={600} loading="lazy"
                  className="h-52 w-full object-cover" />
                <CardContent className="p-6">
                  <h3 className="font-display text-xl font-bold">{b.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" /> {b.location}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" /> {b.phone}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    {(["basic", "standard", "premium"] as const).map((tier) => (
                      <div key={tier} className="rounded-lg border border-border bg-secondary/40 p-2">
                        <p className="text-xs uppercase text-muted-foreground">{tier}</p>
                        <p className="font-display text-lg font-bold text-primary">{fmt(b.prices[tier])}</p>
                        <p className="text-[10px] text-muted-foreground">/mo</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="font-display text-4xl font-bold">Membership <span className="text-primary">Plans</span></h2>
          <p className="mt-3 text-muted-foreground">Pick the plan that matches your ambition. Prices vary slightly by branch.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Basic", price: "from $35", feats: ["Full gym floor access", "Locker room", "Mobile app tracking"] },
            { name: "Standard", price: "from $55", feats: ["Everything in Basic", "Group classes", "Cardio & HIIT studio"], featured: true },
            { name: "Premium", price: "from $85", feats: ["Everything in Standard", "Personal trainer", "Nutrition guidance", "All branches access"] },
          ].map((p) => (
            <Card key={p.name} className={`border-border bg-card ${p.featured ? "ring-2 ring-primary" : ""}`}>
              <CardContent className="p-6">
                {p.featured && <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">MOST POPULAR</span>}
                <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                <p className="mt-2 text-3xl font-bold text-primary">{p.price}<span className="text-base text-muted-foreground">/mo</span></p>
                <ul className="mt-5 space-y-3">
                  {p.feats.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full" variant={p.featured ? "default" : "outline"}>
                  <Link to="/auth" search={{ mode: "register" }}>Choose {p.name}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ + Contact */}
      <section className="border-t border-border bg-card/40 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2">
          <div id="faq">
            <h2 className="font-display text-3xl font-bold">Frequently Asked <span className="text-primary">Questions</span></h2>
            <Accordion type="single" collapsible className="mt-6">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div id="contact">
            <h2 className="font-display text-3xl font-bold">Ask a <span className="text-primary">Question</span></h2>
            <p className="mt-3 text-muted-foreground">Send us your query and our team will get back to you.</p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" rows={4} />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
          <Logo />
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Fitness Fever. All rights reserved.</p>
          <Link to="/auth" search={{ mode: "login" }} className="text-sm text-primary hover:underline">Member Login</Link>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}
