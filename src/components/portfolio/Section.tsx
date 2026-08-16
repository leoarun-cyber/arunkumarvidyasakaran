import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[0.68rem] font-bold tracking-[0.2em] text-primary uppercase">
      {children}
    </span>
  );
}

export function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <SectionLabel>{label}</SectionLabel>
        <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
      {children}
    </span>
  );
}
