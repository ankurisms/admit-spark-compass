import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { PricingCalculator } from "@/components/pricing-calculator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  component: Pricing,
  head: () =>
    pageHead(
      "Admissions Consulting Pricing | NailAdmits",
      "Simple NailAdmits pricing: application prep for 1, 3, or 5 schools, interview prep for up to five mocks, and custom admissions support.",
      "/pricing",
    ),
});

function Pricing() {
  return (
    <main>
      <PageHero
        eyebrow="Simple, transparent pricing"
        title={
          <>
            Choose the support.
            <br />
            <span className="italic text-coral">Keep the clarity.</span>
          </>
        }
        description="Start with application prep, interview prep, or a custom plan. Adjust the number of schools or mock sessions to see your price."
      />
      <section className="container-site py-14 sm:py-20">
        <PricingCalculator />
      </section>
    </main>
  );
}
