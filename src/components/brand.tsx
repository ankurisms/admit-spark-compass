import { Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" aria-label="NailAdmits home" className="group inline-flex items-center gap-2.5">
      <span
        className={cn(
          "relative grid size-9 place-items-center rounded-full transition-transform group-hover:-rotate-6",
          inverse ? "bg-lime text-lime-foreground" : "bg-primary text-primary-foreground",
        )}
      >
        <Check className="size-5" strokeWidth={3} aria-hidden="true" />
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-coral" />
      </span>
      <span
        className={cn(
          "font-display text-[1.75rem] leading-none",
          inverse && "text-primary-foreground",
        )}
      >
        Nail<span className={inverse ? "text-lime" : "text-coral"}>Admits</span>
      </span>
    </Link>
  );
}

export const buttonClasses = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90",
  lime: "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-bold text-lime-foreground transition hover:-translate-y-0.5 hover:brightness-95",
  outline:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-foreground/20 px-5 py-3 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:border-foreground/50",
  light:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-foreground/10",
};
