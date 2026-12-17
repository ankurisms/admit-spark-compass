import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProfileEvaluator } from "@/components/profile-evaluator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/profile-evaluation")({
  component: ProfileEvaluation,
  head: () =>
    pageHead(
      "Free Profile Evaluation | NailAdmits",
      "Get a private MBA or MiM profile-fit evaluation with target-tier benchmarks, four pillar indicators, practical next steps, and tailored support.",
      "/profile-evaluation",
    ),
});

function ProfileEvaluation() {
  return (
    <main>
      <PageHero
        eyebrow="Free profile evaluation"
        title={
          <>
            Your profile is more
            <br />
            than <span className="italic text-coral">a set of numbers.</span>
          </>
        }
        description="Explore your academics, experience, leadership, and story against your target school tier. Get an indicative profile-fit range and practical next steps."
      />
      <section className="container-site py-14 sm:py-20">
        <ProfileEvaluator />
      </section>
    </main>
  );
}
