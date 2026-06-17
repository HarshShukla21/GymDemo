import { Dumbbell } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-bold ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
        <Dumbbell className="h-5 w-5" />
      </span>
      <span className="text-lg tracking-wide">
        FITNESS <span className="text-primary">FEVER</span>
      </span>
    </span>
  );
}