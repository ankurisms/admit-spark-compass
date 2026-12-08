import { createFileRoute } from "@tanstack/react-router";
import { Check, LockKeyhole } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({ component: Contact, head: () => pageHead("Start a Conversation | NailAdmits", "Prepare a concise NailAdmits enquiry for application preparation, interview coaching, or a free profile discussion with Ankur Bhatia.") });

function Contact() {
  return <main><PageHero eyebrow="Start a conversation" title={<>Tell me where<br />you want to <span className="italic text-coral">go next.</span></>} description="Share the essentials—your target degree, the support you’re considering, and the challenge you want to solve." />
    <section className="container-site grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]"><EnquiryForm /><aside className="lg:pt-8"><p className="eyebrow text-coral">A useful first note</p><h2 className="mt-4 font-display text-4xl">What to include</h2><ul className="mt-6 space-y-5">{["Your target schools and application round", "Current test score or preparation stage", "The part of the application worrying you most"].map((item) => <li key={item} className="flex gap-3 text-sm leading-6"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime"><Check className="size-3" /></span>{item}</li>)}</ul><div className="mt-8 rounded-2xl bg-secondary/50 p-5"><LockKeyhole className="size-5 text-coral" /><p className="mt-3 text-sm font-bold">Private by design</p><p className="mt-2 text-xs leading-5 text-muted-foreground">This tool prepares a local brief; it does not transmit or store your information.</p></div></aside></section></main>;
}
