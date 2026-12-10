import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3, FileText, Gauge, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/free-resources")({
  component: FreeResources,
  head: () =>
    pageHead(
      "Free GMAT Tests & Profile Evaluation | NailAdmits",
      "Take a free adaptive GMAT Micro or Mini test and get an instant, private profile evaluation with NailAdmits.",
    ),
});

const resources = [
  {
    eyebrow: "Quick diagnostic",
    title: "Micro test",
    copy: "Ten adaptive Quant and Verbal questions for a fast readiness snapshot.",
    meta: "10 questions · 15 minutes",
    to: "/tests/micro" as const,
    icon: Gauge,
    color: "bg-lime",
  },
  {
    eyebrow: "Fuller diagnostic",
    title: "Mini test",
    copy: "Twenty-four adaptive questions, section insights, and a complete explanation review.",
    meta: "24 questions · 40 minutes",
    to: "/tests/mini" as const,
    icon: Clock3,
    color: "bg-coral",
  },
  {
    eyebrow: "Admissions snapshot",
    title: "Profile evaluation",
    copy: "Assess your academics, experience, leadership, and story against your target school tier.",
    meta: "5 steps · 3–4 minutes",
    to: "/profile-evaluation" as const,
    icon: FileText,
    color: "bg-sage",
  },
];

function FreeResources() {
  return (
    <main>
      <PageHero
        eyebrow="Free services"
        title={
          <>
            Know where you stand.
            <br />
            <span className="italic text-coral">Then decide what’s next.</span>
          </>
        }
        description="Useful diagnostics without a paywall, sign-up form, or hidden result gate. Everything runs privately in your browser."
      />
      <section className="container-site py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {resources.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-3xl border bg-card p-6 transition hover:-translate-y-1"
            >
              <div className={`grid size-14 place-items-center rounded-2xl ${item.color}`}>
                <item.icon className="size-7" />
              </div>
              <p className="eyebrow mt-7 text-coral">{item.eyebrow}</p>
              <h2 className="mt-2 font-display text-5xl">{item.title}</h2>
              <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              <p className="mt-6 border-t pt-5 text-xs font-bold">{item.meta}</p>
              <Link to={item.to} className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                Start now — free <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-4 rounded-2xl bg-secondary/50 p-6 sm:grid-cols-3">
          {[
            { icon: Check, text: "Full results and explanations included" },
            { icon: ShieldCheck, text: "No personal details required" },
            { icon: Gauge, text: "Adaptive difficulty and instant estimates" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3 text-sm font-semibold">
              <item.icon className="size-5 text-coral" />
              {item.text}
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-muted-foreground">
          These short diagnostics are practice tools, not official GMAT exams. Scaled scores and
          percentiles are estimates based on the supplied adaptive model; profile results are
          heuristic and do not predict admission.
        </p>
      </section>
    </main>
  );
}
