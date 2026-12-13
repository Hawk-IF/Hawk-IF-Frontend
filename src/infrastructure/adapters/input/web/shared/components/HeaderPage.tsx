import type { LucideIcon } from "lucide-react";

type HeaderPage = {
  title: string;
  icon: LucideIcon;
  paragraph?: string;
};

export default function HeaderPage({
  title,
  icon: Icon,
  paragraph,
}: HeaderPage) {
  return (
    <header className="space-y-4">
      <div className="ml-2 flex gap-4 items-center">
        <Icon className="size-8 text-emerald-950" />
        <h1 className="font-medium text-3xl text-emerald-950">{title}</h1>
      </div>

      {paragraph && <p className="text-slate-500 text-sm">{paragraph}</p>}
    </header>
  );
}
