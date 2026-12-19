import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b bg-secondary/45">
      <div className="container-site py-14 sm:py-20">
        <p className="eyebrow text-coral">{eyebrow}</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.5fr_0.7fr] lg:items-end">
          <h1 className="max-w-4xl font-display text-5xl leading-[0.98] sm:text-7xl">{title}</h1>
          <div>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">{description}</p>
            {children && <div className="mt-6">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
