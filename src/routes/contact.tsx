import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { DirectEmail } from "@/components/direct-email";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () =>
    pageHead(
      "Start a Conversation | NailAdmits",
      "Prepare a concise NailAdmits enquiry for application preparation, interview coaching, or a free profile discussion with Ankur Bhatia.",
      "/contact",
    ),
});

function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="Start a conversation"
        title={
          <>
            Tell us where
            <br />
            you want to <span className="italic text-coral">go next.</span>
          </>
        }
        description="Share the essentials—your target degree, the support you’re considering, and the challenge you want to solve."
      />
      <section className="container-site grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <EnquiryForm />
        <aside className="lg:pt-8">
          <DirectEmail />
          <p className="eyebrow text-coral">A useful first note</p>
          <h2 className="mt-4 font-display text-4xl">What to include</h2>
          <ul className="mt-6 space-y-5">
            {[
              "Your target schools and application round",
              "Current test score or preparation stage",
              "The part of the application worrying you most",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime">
                  <Check className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
