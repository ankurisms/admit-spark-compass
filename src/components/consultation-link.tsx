import { CalendarDays } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { buttonClasses } from "@/components/brand";
import { cn } from "@/lib/utils";

export function ConsultationLink({ className }: { className?: string }) {
  return (
    <Link to="/contact" className={cn(buttonClasses.primary, className)}>
      <CalendarDays className="size-4" aria-hidden="true" />
      Book a Free Consultation
    </Link>
  );
}
