import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand, buttonClasses } from "@/components/brand";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Free Resources", to: "/free-resources" },
  { label: "What People Say", to: "/testimonials" },
  { label: "Pricing", to: "/pricing" },
  { label: "About Us", to: "/about" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to: string) =>
    pathname === to ||
    (to === "/free-resources" &&
      (pathname.startsWith("/tests/") || pathname === "/profile-evaluation"));

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="container-site flex h-[4.75rem] items-center justify-between gap-6">
        <Brand />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "relative py-2 text-[0.82rem] font-bold text-muted-foreground transition hover:text-foreground",
                isActive(item.to) &&
                  "text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-0.5 after:w-5 after:bg-coral",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link to="/contact" className={buttonClasses.primary}>
            Start a conversation <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav
          className="border-t bg-background px-4 pb-6 pt-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="container-site flex flex-col">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="border-b py-4 text-base font-bold">
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className={`${buttonClasses.primary} mt-5`}>
              Start a conversation <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
