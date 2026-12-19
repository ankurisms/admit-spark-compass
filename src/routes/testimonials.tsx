import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Globe2, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ConsultationLink } from "@/components/consultation-link";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/testimonials")({
  component: Testimonials,
  head: () =>
    pageHead(
      "Candidate Testimonials & Admit Outcomes | NailAdmits",
      "Read candidate stories from Sayantani, Apurv, and Aman, and explore admits secured with Ankur Bhatia’s guidance at leading global schools.",
      "/testimonials",
    ),
});

const testimonials = [
  {
    name: "Sayantani",
    meta: "LBS Sloan · 2023 batch",
    initials: "SA",
    quote:
      "Ankur has been an excellent coach and mentor in my journey to successfully get into SLOAN, 2023 batch at London Business School. He's been very patient, proactive, agile, systematic and responsive. It was a difficult journey since Sloan is very different, meant for senior leadership and unlike MBA admissions. He handled the diversity skillfully, ensured meeting the timelines. He is a coach who creates a space of comfort, openness where you can ideate, bring out your best thoughts and carve your thoughts into action. I highly recommend Ankur for coaching and mentoring more fellows and enlighten others. Special thanks to you for supporting me in my journey. Hope to strengthening our connect in the future. Thanks once again!",
  },
  {
    name: "Apurv",
    meta: "GMAT 660 · HHL admit · WHU interview invite",
    initials: "AP",
    quote:
      "Ankur highlighted my extracurricular activities and made my tech-heavy CV more suitable for an MBA. As a result, I started receiving positive feedback on my CV. The Statement of Purpose (SOP) that he helped me write was quite captivating. He assisted me in emphasizing my achievements and extracurricular activities since my school days, presenting them in a compelling way that aligned with my current work and goals. Previously, my SOP was dull and uninteresting, filled with clichéd statements about an IT engineer's work. However, after listening to my story, Ankur made me realize that there were many noteworthy points to include. Together, we created a strong SOP.",
  },
  {
    name: "Aman",
    meta: "GMAT 640 · Pittsburgh & Maryland admits · $94K scholarships",
    initials: "AM",
    quote:
      "Ankur played a crucial role in my application journey, and I highly value the guidance and support he provided throughout the process. With his help, I was able to secure admissions into the University of Pittsburgh and the University of Maryland, receiving a scholarship of $32,000 from the University of Pittsburgh and a graduate assistantship of $62,000 from University of Maryland.\n\nBefore I had the privilege of working with Ankur, I faced the daunting task of crafting a compelling and unique application that would set me apart from other applicants. As a newcomer to the Global MBA application process, I was overwhelmed and unsure of where to begin. Ankur's deep understanding of the application process and his ability to tailor guidance to my specific needs made all the difference.\n\nHis commitment to understanding my unique background, strengths, and aspirations allowed him to provide personalized and tailored guidance. He has a keen eye for detail and an exceptional ability to help applicants present their stories in a concise and impactful manner. Ankur's insights and suggestions were invaluable in refining my application and highlighting my potential.\n\nBeyond his expertise, Ankur's dedication to my success was evident throughout the process. He consistently went above and beyond to ensure that I felt supported and confident in my applications. His genuine interest in my goals and aspirations made our interactions meaningful and productive. His guidance truly made difference in realizing my academic and professional goals.",
  },
];

const outcomes = [
  { school: "LBS", location: "London, UK" },
  { school: "LSE", location: "London, UK" },
  { school: "Esade", location: "Barcelona, Spain" },
  { school: "UBC Sauder", location: "Vancouver, Canada" },
  { school: "Purdue", location: "Indiana, US" },
  { school: "Gies UIUC", location: "Illinois, US" },
  { school: "HHL", location: "Leipzig, Germany" },
];

function Testimonials() {
  return (
    <main>
      <PageHero
        eyebrow="Candidate testimonials"
        title={
          <>
            Real journeys.
            <br />
            <span className="italic text-coral">In their own words.</span>
          </>
        }
        description="From senior-leadership applications to tech-heavy CVs and scholarship wins, hear what candidates say about working with Ankur."
      />
      <section className="container-site py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.slice(0, 2).map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col rounded-3xl border bg-card p-7 sm:p-9"
            >
              <Quote className="size-9 text-coral" fill="currentColor" />
              <blockquote className="mt-6 mb-8 text-[0.95rem] leading-7 text-muted-foreground">
                “{item.quote}”
              </blockquote>
              <footer className="mt-auto flex items-center gap-4 border-t pt-6">
                <span className="grid size-12 place-items-center rounded-full bg-lime font-display text-xl">
                  {item.initials}
                </span>
                <div>
                  <cite className="not-italic font-bold">{item.name}</cite>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.meta}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
        <article className="mt-6 rounded-3xl bg-primary p-7 text-primary-foreground sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.32fr_0.68fr]">
            <div className="flex h-full flex-col">
              <Quote className="size-10 text-lime" fill="currentColor" />
              <h2 className="mt-5 font-display text-5xl">Aman’s journey</h2>
              <p className="mt-4 text-sm leading-6 text-primary-foreground/65">
                GMAT 640
                <br />
                University of Pittsburgh
                <br />
                University of Maryland
              </p>
              <div className="mt-6 inline-flex self-start rounded-full bg-lime px-4 py-2 text-sm font-extrabold text-lime-foreground">
                $94K in scholarships
              </div>
            </div>
            <blockquote className="text-[0.95rem] leading-7 text-primary-foreground/80">
              {itemParagraphs(testimonials[2]!.quote)}
              <footer className="mt-8 border-t border-primary-foreground/35 pt-6 font-bold text-primary-foreground">
                — Aman
              </footer>
            </blockquote>
          </div>
        </article>
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-coral">More admit outcomes</p>
              <h2 className="mt-3 font-display text-5xl">Across schools and borders.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Candidates Ankur has helped have secured offers across the UK, Europe, Canada, and the
              United States.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((item) => (
              <article key={item.school} className="rounded-2xl border bg-card p-5">
                <BadgeCheck className="size-6 text-coral" />
                <h3 className="mt-6 font-display text-4xl">{item.school}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>
              </article>
            ))}
            <div className="rounded-2xl bg-lime p-5">
              <Globe2 className="size-6" />
              <h3 className="mt-6 font-display text-3xl">
                Your story
                <br />
                could be next.
              </h3>
              <ConsultationLink className="mt-5 px-4 text-xs" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function itemParagraphs(quote: string) {
  return quote.split("\n\n").map((paragraph) => (
    <p key={paragraph} className="mb-4 last:mb-0">
      {paragraph}
    </p>
  ));
}
