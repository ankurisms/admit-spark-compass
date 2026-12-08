import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProfileEvaluator } from "@/components/profile-evaluator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/profile-evaluation")({ component: ProfileEvaluation, head: () => pageHead("Free Profile Evaluation | NailAdmits", "Get a private, instant evaluation of your MBA, MiM, or MiF profile with practical next steps and a suggested NailAdmits support plan.") });

function ProfileEvaluation() {
  return <main><PageHero eyebrow="Free profile evaluation" title={<>Your profile is more<br />than <span className="italic text-coral">a set of numbers.</span></>} description="Use five core inputs to find a useful starting point. Then bring the human context—your choices, motivations, and ambitions—into the conversation." /><section className="container-site py-14 sm:py-20"><ProfileEvaluator /></section></main>;
}
