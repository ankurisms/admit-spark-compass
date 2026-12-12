import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsultationLink } from "@/components/consultation-link";
import { indicatorOf, recommend, type Inputs } from "@/lib/profile";

const flagText: Record<string, string> = {
  NO_TEST: "Most programs require a test score. Your result is provisional until one is available.",
  WX_HIGH_CONSIDER_EMBA: "Consider an Executive MBA or a program-fit review given your experience.",
  WX_LOW_CONSIDER_DEFERRED_OR_MIM: "Consider a deferred-entry MBA or MiM given your experience.",
  WX_HIGH_CONSIDER_MBA: "Consider an MBA given your work experience.",
  LOW_GPA_ADDENDUM: "Consider an academic addendum to explain your academic record.",
  TIGHT_DEADLINE:
    "With less than 1.5 months and at least three schools, review the feasibility of your deadlines.",
};

export function ProfileResults({ input, onEdit }: { input: Inputs; onEdit: () => void }) {
  const result = recommend(input);
  return (
    <div className="space-y-8" aria-live="polite">
      <div className="border-b pb-8">
        <p className="eyebrow text-coral">
          Your indicative profile fit · {input.degree} · {input.tier}
        </p>
        <h2 className="mt-3 font-display text-4xl">
          {result.band} for {input.tier}
        </h2>
        <p className="mt-5 text-3xl font-bold">
          {result.index.value} / 100{" "}
          <span className="text-lg font-normal text-muted-foreground">
            ({result.index.low}–{result.index.high})
          </span>
        </p>
        <p className="mt-2 text-sm font-semibold">
          Profile fit index · {result.confidence} confidence
          {result.provisional ? " · Provisional" : ""}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">
          Indicative only, using provisional benchmark assumptions—not yet verified published class
          profiles. This is a profile-fit heuristic, not an admission probability, percentile, or
          ranking.
        </p>
      </div>
      {input.test.type === "GMAT_EARLIER" &&
        input.test.legacyScore != null &&
        input.test.focusRange && (
          <p className="text-sm leading-6 text-muted-foreground">
            GMAT (Earlier Edition): {input.test.legacyScore}. Focus equivalent used:{" "}
            {input.test.focusEquiv} (GMAC linked range {input.test.focusRange.min}–
            {input.test.focusRange.max}; rounded midpoint).
          </p>
        )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(result.pillars).map(([name, value]) => (
          <div key={name} className="border-b pb-4">
            <p className="text-sm capitalize text-muted-foreground">{name}</p>
            <p className="mt-2 text-lg font-bold">{indicatorOf(value)}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="font-display text-3xl">What would help most</h3>
        <ul className="mt-4 space-y-4">
          {result.levers.map((lever) => (
            <li key={lever.id} className="flex items-start gap-3">
              <Check className="mt-1 size-4 shrink-0 text-coral" />
              <div>
                <p className="text-sm font-semibold">{lever.label}</p>
                <p className="text-xs text-muted-foreground">{lever.gain} potential gain</p>
              </div>
            </li>
          ))}
        </ul>
        {result.levers.length === 0 && (
          <p className="mt-3 text-sm text-muted-foreground">
            Your evidence is already strong across these areas. Focus on school fit and thoughtful
            execution.
          </p>
        )}
      </div>
      {result.flags.length > 0 && (
        <div className="border-l-2 border-coral pl-5">
          <h3 className="font-semibold">Points to consider</h3>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
            {result.flags.map((flag) => (
              <li key={flag}>{flagText[flag] ?? flag}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="border-t pt-8">
        <h3 className="font-display text-3xl">Suggested support</h3>
        {result.schoolsNudge && (
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {result.schoolsNudge} Your selected package and price are unchanged.
          </p>
        )}
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {result.applicationPrep && (
            <div className="rounded-lg border bg-card p-5">
              <h4 className="font-bold">Application prep</h4>
              <p className="mt-3 text-2xl font-bold">${result.applicationPrep.price}</p>
              <p className="mt-2 text-sm">
                {result.applicationPrep.schools}{" "}
                {result.applicationPrep.schools === 1 ? "school" : "schools"}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                School shortlisting, resume, comprehensive application strategy and review.
              </p>
            </div>
          )}
          <div className="rounded-lg border bg-card p-5">
            <h4 className="font-bold">Interview prep</h4>
            <p className="mt-3 text-2xl font-bold">${result.interviewPrep.price}</p>
            <p className="mt-2 text-sm">
              {result.interviewPrep.sessions} suggested mock{" "}
              {result.interviewPrep.sessions === 1 ? "session" : "sessions"} with feedback
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              $99 first session, $79 each additional session.
            </p>
          </div>
        </div>
        {result.custom && (
          <div className="mt-5 border-l-2 border-coral pl-5">
            <h4 className="font-bold">Custom support</h4>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              A personal discussion would help with: {result.customReasons.join("; ")}.
            </p>
            <Button asChild className="mt-4">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        )}
        <p className="mt-4 text-xs text-muted-foreground">
          Prices in USD, exclusive of GST where applicable.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ConsultationLink />
          <Button asChild variant="outline">
            <Link to="/pricing">View packages</Link>
          </Button>
        </div>
      </div>
      <Button variant="ghost" onClick={onEdit}>
        <ArrowLeft /> Adjust inputs
      </Button>
      <p className="text-xs leading-5 text-muted-foreground">
        Your inputs stay in this browser. Nothing is stored or sent. Report original grades on
        applications; GPA equivalents are approximate.
      </p>
    </div>
  );
}
