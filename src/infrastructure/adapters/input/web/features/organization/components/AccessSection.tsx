import type { ReactNode } from "react";

interface AccessSectionProps {
  title: string;
  children: ReactNode;
}

export function AccessSection({ title, children }: AccessSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-slate-700">{title}</h2>

      <div
        className="
                grid grid-cols-1 gap-3
                sm:grid-cols-2
                md:grid-cols-1
                lg:grid-cols-2
                xl:grid-cols-3
            "
      >
        {children}
      </div>
    </section>
  );
}
