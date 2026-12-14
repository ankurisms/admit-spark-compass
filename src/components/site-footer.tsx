import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Brand } from "@/components/brand";
import { CONTACT_EMAIL } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-site py-14 sm:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-primary-foreground/20 pb-12 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-lime">Your next chapter</p>
            <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[0.98] sm:text-6xl">
              Make the application sound like you—on your best day.
            </h2>
          </div>
          <Link
            to="/profile-evaluation"
            className="inline-flex shrink-0 items-center gap-2 font-bold text-lime"
          >
            Get your free evaluation <ArrowRight className="size-5" />
          </Link>
        </div>
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Brand inverse />
            <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/70">
              Thoughtful, 1:1 admissions consulting for study programs at top global schools.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-4 text-lime">Explore</p>
            <div className="flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
              <Link to="/free-resources" className="hover:text-lime">
                Free Micro GMAT
              </Link>
              <Link to="/free-resources" className="hover:text-lime">
                Free Mini GMAT
              </Link>
              <Link to="/testimonials" className="hover:text-lime">
                Customer Speak
              </Link>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-4 text-lime">NailAdmits</p>
            <div className="flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
              <Link to="/about" className="hover:text-lime">
                About Us
              </Link>
              <Link to="/pricing" className="hover:text-lime">
                Pricing
              </Link>
              <p className="flex flex-wrap items-center gap-x-1.5">
                <Link to="/contact" className="hover:text-lime">
                  Enquiry
                </Link>
                <span aria-hidden="true">/</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-lime">
                  Email
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-6 text-xs leading-5 text-primary-foreground/55">
          <p>© {new Date().getFullYear()} NailAdmits. Independent admissions consulting.</p>
          <p className="mt-1">
            GMAT is a registered trademark of the Graduate Management Admission Council. NailAdmits
            is not affiliated with or endorsed by GMAC. Diagnostic scores and profile results are
            indicative only.
          </p>
        </div>
      </div>
    </footer>
  );
}
