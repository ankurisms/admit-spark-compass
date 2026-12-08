import { useState } from "react";
import { Calculator } from "lucide-react";
import { ConsultationLink } from "@/components/consultation-link";
import { buttonClasses } from "@/components/brand";
import { APPLICATION_PACKAGES, calculatePackageTotal, type SchoolCount } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export function PricingCalculator() {
  const [schools, setSchools] = useState<SchoolCount>(3);
  const [sessions, setSessions] = useState(0);
  const total = calculatePackageTotal(schools, sessions);

  return (
    <div className="rounded-3xl bg-primary p-6 text-primary-foreground sm:p-9">
      <div className="flex items-center gap-3"><Calculator className="size-6 text-lime" /><h2 className="font-display text-4xl">Build your support plan</h2></div>
      <p className="mt-3 text-sm text-primary-foreground/70">Combine application prep with any number of interview mocks. No hidden arithmetic.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <fieldset><legend className="eyebrow text-lime">Application schools</legend><div className="mt-3 flex gap-2">
          {APPLICATION_PACKAGES.map((item) => <button key={item.schools} type="button" onClick={() => setSchools(item.schools)} className={cn("flex-1 rounded-xl border border-primary-foreground/20 px-3 py-3 text-sm font-bold", schools === item.schools && "border-lime bg-lime text-lime-foreground")}>{item.schools} {item.schools === 1 ? "school" : "schools"}</button>)}
        </div></fieldset>
        <label className="text-sm font-bold">Interview sessions
          <select value={sessions} onChange={(e) => setSessions(Number(e.target.value))} className="mt-3 min-h-12 w-full rounded-xl border border-primary-foreground/20 bg-primary px-4 text-primary-foreground">
            <option value="0">Application prep only</option>{[1, 2, 3, 4, 5].map((count) => <option key={count} value={count}>{count} {count === 1 ? "session" : "sessions"}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-5 border-t border-primary-foreground/20 pt-7 sm:flex-row sm:items-center">
        <div><p className="text-sm text-primary-foreground/60">Estimated total</p><p className="font-display text-6xl text-lime">${total}</p></div>
        <ConsultationLink className={buttonClasses.lime} />
      </div>
    </div>
  );
}
