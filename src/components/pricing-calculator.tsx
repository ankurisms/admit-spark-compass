import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, FileCheck2, MessagesSquare, Puzzle } from "lucide-react";
import { ConsultationLink } from "@/components/consultation-link";
import { buttonClasses } from "@/components/brand";
import {
  APPLICATION_PACKAGES,
  DEFAULT_APPLICATION_SCHOOLS,
  DEFAULT_INTERVIEW_SESSIONS,
  INTERVIEW_SESSION_OPTIONS,
  calculateInterviewTotal,
  calculatePackageTotal,
  type SchoolCount,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

const applicationFeatures = [
  "School shortlisting",
  "Resume development",
  "Comprehensive application strategy",
  "Detailed application review",
];

export function PricingCalculator() {
  const [schools, setSchools] = useState<SchoolCount>(DEFAULT_APPLICATION_SCHOOLS);
  const [sessions, setSessions] = useState(DEFAULT_INTERVIEW_SESSIONS);
  const applicationTotal = calculatePackageTotal(schools, 0);
  const interviewTotal = calculateInterviewTotal(sessions);

  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-3">
      <article className="flex flex-col rounded-3xl border border-coral bg-card p-7 shadow-editorial sm:p-8">
        <FileCheck2 className="size-8 text-coral" />
        <p className="eyebrow mt-6 text-coral">Application prep</p>
        <h2 className="mt-3 font-display text-4xl">A sharper story for every school.</h2>
        <div className="mt-6 flex items-end gap-2">
          <span className="font-display text-7xl leading-none">${applicationTotal}</span>
        </div>
        <fieldset className="mt-7">
          <legend className="text-sm font-bold">Number of schools</legend>
          <div className="mt-3 flex gap-2">
            {APPLICATION_PACKAGES.map((item) => (
              <button
                key={item.schools}
                type="button"
                aria-pressed={schools === item.schools}
                onClick={() => setSchools(item.schools)}
                className={cn(
                  "min-h-11 flex-1 rounded-xl border px-3 py-2 text-sm font-bold transition",
                  schools === item.schools
                    ? "border-primary bg-lime text-lime-foreground"
                    : "hover:border-coral",
                )}
              >
                {item.schools}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Choose 1, 3, or 5 schools.</p>
        </fieldset>
        <ul className="my-7 flex-1 space-y-3 border-t pt-6">
          {applicationFeatures.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm leading-6">
              <Check className="mt-1 size-4 shrink-0 text-success" />
              {feature}
            </li>
          ))}
        </ul>
        <ConsultationLink className="w-full" />
      </article>

      <article className="flex flex-col rounded-3xl border bg-card p-7 sm:p-8">
        <MessagesSquare className="size-8 text-coral" />
        <p className="eyebrow mt-6 text-coral">Interview prep</p>
        <h2 className="mt-3 font-display text-4xl">Practice out loud. Improve with purpose.</h2>
        <div className="mt-6 flex items-end gap-2">
          <span className="font-display text-7xl leading-none">${interviewTotal}</span>
          <span className="pb-1 text-xs text-muted-foreground">total</span>
        </div>
        <label className="mt-7 text-sm font-bold">
          Mock sessions
          <select
            value={sessions}
            onChange={(event) => setSessions(Number(event.target.value))}
            className="mt-3 min-h-12 w-full rounded-xl border bg-background px-4 text-foreground"
          >
            {INTERVIEW_SESSION_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "session" : "sessions"}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-2 text-xs text-muted-foreground">
          $99 for the first mock; $79 for each additional session.
        </p>
        <ul className="my-7 flex-1 space-y-3 border-t pt-6">
          {[
            "Realistic one-to-one mock interview",
            "Detailed feedback on content and delivery",
            "Focused priorities for your next session",
          ].map((feature) => (
            <li key={feature} className="flex gap-3 text-sm leading-6">
              <Check className="mt-1 size-4 shrink-0 text-success" />
              {feature}
            </li>
          ))}
        </ul>
        <ConsultationLink className="w-full" />
      </article>

      <article className="flex flex-col rounded-3xl bg-primary p-7 text-primary-foreground sm:p-8">
        <Puzzle className="size-8 text-lime" />
        <p className="eyebrow mt-6 text-lime">Custom</p>
        <h2 className="mt-3 font-display text-4xl">Support shaped around your journey.</h2>
        <p className="mt-6 text-sm leading-7 text-primary-foreground/70">
          Need a different combination of schools, sessions, or application support? Tell us what
          you are working toward and we will shape a plan with you.
        </p>
        <div className="my-7 flex-1 border-t border-primary-foreground/20 pt-6">
          <p className="font-display text-4xl text-lime">Let’s discuss.</p>
          <p className="mt-3 text-sm text-primary-foreground/60">
            Pricing depends on the support you need.
          </p>
        </div>
        <Link to="/contact" className={cn(buttonClasses.lime, "w-full")}>
          Contact us <ArrowRight className="size-4" />
        </Link>
      </article>
    </div>
  );
}
