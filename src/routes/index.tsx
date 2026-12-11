import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  FileCheck2,
  MessagesSquare,
  PenLine,
  Target,
} from "lucide-react";
import { buttonClasses } from "@/components/brand";
import { pageHead } from "@/lib/seo";
import lbsLogo from "@/assets/school-lbs.png.asset.json";
import lseLogo from "@/assets/school-lse-red.png.asset.json";
import esadeLogo from "@/assets/school-esade.png.asset.json";
import giesLogo from "@/assets/school-gies.png.asset.json";
import hhlLogo from "@/assets/school-hhl.png.asset.json";
import purdueLogo from "@/assets/school-purdue.png.asset.json";
import ubcLogo from "@/assets/school-ubc.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () =>
    pageHead(
      "NailAdmits | Nail the story. Win the admit.",
      "Global MBA, MiM, and MiF admissions consulting with Ankur Bhatia. Application prep, interview coaching, free GMAT tests, and profile evaluation.",
    ),
});

const schools = [
  { name: "London Business School", logo: lbsLogo },
  { name: "London School of Economics", logo: lseLogo },
  { name: "Esade", logo: esadeLogo },
  { name: "UBC Sauder School of Business", logo: ubcLogo },
  { name: "Gies College of Business, University of Illinois", logo: giesLogo },
  { name: "Purdue University", logo: purdueLogo },
  { name: "HHL Leipzig Graduate School of Management", logo: hhlLogo },
];

function Index() {
  return (
    <main>
      <section className="relative overflow-hidden border-b">
        <div className="container-site grid min-h-[42rem] items-center gap-12 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <div className="animate-rise">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-bold">
              <span className="size-2 rounded-full bg-coral" />
              Boutique 1:1 admissions consulting
            </div>
            <h1 className="mt-7 font-display text-[4.4rem] leading-[0.88] tracking-[-0.035em] sm:text-[6.4rem] lg:text-[7rem]">
              Nail the story.
              <br />
              <span className="italic text-coral">Win the admit.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Your achievements already matter. NailAdmits helps you turn them into focused,
              credible applications that top schools can say yes to.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/profile-evaluation" className={buttonClasses.primary}>
                Evaluate my profile — FREE <ArrowRight className="size-4" />
              </Link>
              <Link to="/pricing" className={buttonClasses.outline}>
                Explore our services <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[31rem] lg:mx-0">
            <div className="absolute -inset-5 rotate-3 rounded-[2rem] bg-lime" />
            <div className="relative rotate-[-2deg] rounded-[1.6rem] border-2 border-primary bg-card p-6 shadow-editorial sm:p-8">
              <div className="flex items-center justify-between border-b pb-5">
                <div>
                  <p className="eyebrow text-coral">Application review</p>
                  <p className="mt-1 text-sm font-bold">Your story, with intent.</p>
                </div>
                <FileCheck2 className="size-9 text-coral" />
              </div>
              <div className="space-y-6 py-7">
                {[
                  ["01", "Find the through-line", "Connect your choices, impact, and ambition."],
                  ["02", "Make every word earn its place", "Specific, human, and school-specific."],
                  ["03", "Walk in ready", "Interview answers that sound like you."],
                ].map(([number, title, copy]) => (
                  <div key={number} className="flex gap-4">
                    <span className="font-display text-3xl text-coral">{number}</span>
                    <div>
                      <h3 className="font-bold">{title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{copy}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-primary p-5 text-primary-foreground">
                <div>
                  <p className="eyebrow text-lime">The goal</p>
                  <p className="mt-1 font-display text-3xl">An emphatic yes.</p>
                </div>
                <span className="grid size-12 place-items-center rounded-full bg-lime text-lime-foreground">
                  <Check className="size-7" strokeWidth={3} />
                </span>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-2 rotate-3 rounded-xl border-2 border-primary bg-coral px-5 py-3 font-display text-2xl sm:-right-7">
              Be remembered.
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-7 text-primary-foreground">
        <div className="container-site">
          <p className="eyebrow text-center text-primary-foreground/55">
            Some of the successful destinations landed
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {schools.map((school, index) => (
              <div
                key={school.name}
                className={`grid h-16 place-items-center rounded-xl bg-card px-4 sm:h-20 ${index === schools.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <img
                  src={school.logo.url}
                  alt={school.name}
                  className="max-h-10 max-w-full object-contain sm:max-h-14"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow text-coral">How NailAdmits helps</p>
            <h2 className="mt-4 font-display text-5xl leading-none sm:text-6xl">
              Less guesswork.
              <br />
              More conviction.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-muted-foreground">
              No generic school lists or polished-to-death AI essays. Get a clear strategy and
              honest, detailed personal feedback from first brainstorm to final interview.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Position",
                copy: "Choose schools for fit and build a narrative only you could own.",
                number: "01",
              },
              {
                icon: PenLine,
                title: "Prepare",
                copy: "Shape essays and application details into one coherent argument.",
                number: "02",
              },
              {
                icon: MessagesSquare,
                title: "Perform",
                copy: "Practice thoughtful interview answers and act on direct feedback.",
                number: "03",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex min-h-72 flex-col rounded-2xl border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="size-6 text-coral" />
                  <span className="font-display text-2xl text-muted-foreground/50">
                    {item.number}
                  </span>
                </div>
                <div className="mt-auto">
                  <h3 className="font-display text-4xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary/45">
        <div className="container-site py-16 sm:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-coral">Free, useful, no sign-up</p>
              <h2 className="mt-4 font-display text-5xl sm:text-6xl">
                Start with a reality check.
              </h2>
            </div>
            <Link to="/free-resources" className="inline-flex items-center gap-2 font-bold">
              All free resources <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                type: "15 minutes · 10 questions",
                title: "GMAT Micro",
                copy: "A fast adaptive pulse-check across Quant and Verbal.",
                to: "/tests/micro" as const,
                icon: Clock3,
              },
              {
                type: "40 minutes · 24 questions",
                title: "GMAT Mini",
                copy: "A fuller adaptive diagnostic with detailed answer review.",
                to: "/tests/mini" as const,
                icon: FileCheck2,
              },
              {
                type: "2 minutes · instant result",
                title: "Profile Evaluation",
                copy: "Understand your readiness, gaps, and practical next steps.",
                to: "/profile-evaluation" as const,
                icon: Target,
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:border-coral"
              >
                <item.icon className="size-7 text-coral" />
                <p className="eyebrow mt-7 text-muted-foreground">{item.type}</p>
                <h3 className="mt-2 font-display text-4xl">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  Start free <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
