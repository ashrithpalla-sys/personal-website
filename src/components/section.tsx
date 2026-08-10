import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children?: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="flex min-h-screen scroll-mt-16 flex-col items-center justify-center border-b border-black/5 px-6 py-24 dark:border-white/5"
    >
      <div className="w-full max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        <div className="mt-4 text-foreground/65">
          {children ?? <p>Content coming soon.</p>}
        </div>
      </div>
    </section>
  );
}
