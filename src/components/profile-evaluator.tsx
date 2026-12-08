import { useState, type FormEvent } from "react";
import { ArrowRight, Check, RotateCcw, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { buttonClasses } from "@/components/brand";
import { evaluateProfile, type Degree, type ProfileInput, type StoryStrength } from "@/lib/profile";

const inputClass = "mt-2 min-h-12 w-full rounded-xl border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground/70";
const initialInput: ProfileInput = { degree: "MBA", gmat: 655, gpa: 3.4, experience: 4, story: 2 };

export function ProfileEvaluator() {
  const [input, setInput] = useState<ProfileInput>(initialInput);
  const [result, setResult] = useState<ReturnType<typeof evaluateProfile> | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(evaluateProfile(input));
  }

  return (
    <div className="overflow-hidden rounded-3xl border bg-card shadow-editorial">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <form onSubmit={submit} className="p-6 sm:p-9">
          <div className="mb-7 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-lime"><Sparkles className="size-5" /></span>
            <div><h2 className="font-display text-3xl">Your profile snapshot</h2><p className="text-xs text-muted-foreground">Five inputs. Instant, private results.</p></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold">Target degree
              <select className={inputClass} value={input.degree} onChange={(e) => setInput({ ...input, degree: e.target.value as Degree })}>
                <option>MBA</option><option>MiM</option><option>MiF</option>
              </select>
            </label>
            <label className="text-sm font-bold">GMAT or GMAT-equivalent
              <input className={inputClass} type="number" min="205" max="805" step="5" required value={input.gmat} onChange={(e) => setInput({ ...input, gmat: Number(e.target.value) })} />
            </label>
            <label className="text-sm font-bold">Undergraduate GPA <span className="font-normal text-muted-foreground">/ 4.0</span>
              <input className={inputClass} type="number" min="0" max="4" step="0.1" required value={input.gpa} onChange={(e) => setInput({ ...input, gpa: Number(e.target.value) })} />
            </label>
            <label className="text-sm font-bold">Work experience <span className="font-normal text-muted-foreground">years</span>
              <input className={inputClass} type="number" min="0" max="40" step="0.5" required value={input.experience} onChange={(e) => setInput({ ...input, experience: Number(e.target.value) })} />
            </label>
            <label className="text-sm font-bold sm:col-span-2">How developed is your story?
              <select className={inputClass} value={input.story} onChange={(e) => setInput({ ...input, story: Number(e.target.value) as StoryStrength })}>
                <option value="3">Strong — clear leadership, impact, and direction</option>
                <option value="2">Solid — some highlights, but not yet connected</option>
                <option value="1">Developing — still exploring my narrative</option>
              </select>
            </label>
          </div>
          <button className={`${buttonClasses.primary} mt-7 w-full`} type="submit">Evaluate my profile <ArrowRight className="size-4" /></button>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">Indicative only—not an admissions prediction. Your entries are processed in this browser and are not sent anywhere.</p>
        </form>
        <div className="bg-primary p-6 text-primary-foreground sm:p-9">
          {result ? (
            <div className="animate-rise">
              <div className="flex items-start justify-between gap-5">
                <div><p className="eyebrow text-lime">Your indicative fit</p><h3 className="mt-3 font-display text-4xl">{result.tier}</h3></div>
                <div className="grid size-20 shrink-0 place-items-center rounded-full border-4 border-lime text-center"><span><strong className="block text-2xl">{result.score}</strong><small className="text-primary-foreground/60">/ 100</small></span></div>
              </div>
              <p className="mt-5 text-sm leading-6 text-primary-foreground/75">{result.message}</p>
              <div className="mt-6 rounded-2xl bg-primary-foreground/10 p-5">
                <p className="eyebrow text-lime">Suggested support</p><p className="mt-2 font-bold">{result.suggestedSupport}</p>
              </div>
              <ul className="mt-6 space-y-4">
                {result.nextSteps.map((step) => <li key={step} className="flex gap-3 text-sm leading-6 text-primary-foreground/80"><Check className="mt-1 size-4 shrink-0 text-lime" />{step}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className={buttonClasses.lime}>Discuss my profile <ArrowRight className="size-4" /></Link>
                <button type="button" onClick={() => setResult(null)} className={buttonClasses.light}><RotateCcw className="size-4" /> Adjust inputs</button>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[28rem] flex-col justify-between">
              <p className="eyebrow text-lime">What you’ll get</p>
              <div>
                <p className="font-display text-[9rem] leading-[0.7] text-lime">?</p>
                <h3 className="mt-8 font-display text-4xl">A clearer starting point.</h3>
                <p className="mt-4 text-sm leading-6 text-primary-foreground/70">See your indicative readiness tier, the support that fits your profile, and three practical next steps.</p>
              </div>
              <p className="text-xs text-primary-foreground/50">No sign-up. No score gate. No automated admit claims.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
