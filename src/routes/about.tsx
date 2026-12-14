import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, School, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { pageHead } from "@/lib/seo";
import ankurPortrait from "@/assets/ankur-bhatia.jpg.asset.json";

export const Route = createFileRoute("/about")({
  component: About,
  head: () =>
    pageHead(
      "About Ankur Bhatia | NailAdmits",
      "Meet Ankur Bhatia, HHL full-time MBA and founder of NailAdmits, helping candidates build thoughtful applications for leading global schools.",
    ),
});

function About() {
  return (
    <main>
      <PageHero
        eyebrow="Your consultant"
        title={
          <>
            About
            <br />
            <span className="italic text-coral">Ankur Bhatia.</span>
          </>
        }
        description="First-hand international application experience. A practical eye for positioning. Honest feedback that helps your real story come through."
      />
      <section className="container-site py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="paper-grid overflow-hidden rounded-3xl bg-lime p-6 sm:p-8">
              <img
                src={ankurPortrait.url}
                alt="Ankur Bhatia, founder of NailAdmits"
                className="aspect-[4/5] w-full rotate-1 rounded-2xl border-2 border-primary object-cover object-[center_28%] shadow-editorial"
              />
            </div>
          </div>
          <div>
            <p className="eyebrow text-coral">The journey</p>
            <h2 className="mt-4 font-display text-5xl">From applicant to advisor.</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Ankur did FT-MBA at HHL Leipzig with HHL Asia Pacific and DAAD STIBET scholarships.
              His own admissions journey included an admit from ESMT Berlin and an interview call
              from RSM, Rotterdam that he declined.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Through NailAdmits, he works with candidates on the parts of the process that are
              hardest to see for yourself: the through-line in your experience, the gaps in your
              school rationale, and the details that make an application credible.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Some of the top schools that he has helped candidates secure admits from include LBS,
              LSE, Esade, and UBC Sauder.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: GraduationCap,
                  title: "Been through it",
                  copy: "First-hand experience across International school applications.",
                },
                {
                  icon: Sparkles,
                  title: "Story before polish",
                  copy: "Substance and specificity ahead of impressive-sounding filler.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border bg-card p-5">
                  <item.icon className="size-6 text-coral" />
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 rounded-3xl bg-secondary/45 p-7 sm:p-10">
          <div className="flex items-center gap-3">
            <School className="size-7 text-coral" />
            <h2 className="font-display text-4xl">The NailAdmits review standard</h2>
          </div>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {["Specific over generic", "Candid over comforting", "Your voice over a template"].map(
              (item, index) => (
                <div key={item} className="border-t-2 border-primary pt-5">
                  <span className="font-display text-3xl text-coral">0{index + 1}</span>
                  <h3 className="mt-3 font-bold">{item}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {
                      [
                        "Every school answer should show deliberate research and a real connection to your goals.",
                        "You get clear feedback on what is not working, along with a practical way to improve it.",
                        "The strongest application still sounds like you—only more focused and more compelling.",
                      ][index]
                    }
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
