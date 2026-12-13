import { ArrowUpRight, type LucideIcon } from "lucide-react";

import { Card, CardContent } from "@web/shared/components/ui/card";

interface AccessCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
}

export function AccessCard({
  title,
  description,
  icon: Icon,
  onClick,
}: AccessCardProps) {
  return (
    <Card
      onClick={onClick}
      role="button"
      tabIndex={0}
      className="
                max-w-110 min-w-70
                group relative cursor-pointer overflow-hidden
                rounded-xl ring-slate-200 bg-white
                shadow-sm transition-all duration-200
                hover:-translate-y-0.5 hover:border-emerald-800/30
                hover:shadow-md hover:bg-emerald-50/70
                focus-visible:outline-none
                hover:ring-emerald-500
                focus-visible:ring-2 focus-visible:ring-emerald-700
                focus-visible:ring-offset-2
            "
    >
      <CardContent className="flex min-h-36 flex-col gap-5 p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-5">
            <div
              className="
                            flex size-15 items-center justify-center
                            rounded-lg bg-emerald-50
                            text-emerald-800
                            transition-colors
                            group-hover:bg-emerald-100
                        "
            >
              <Icon size={24} strokeWidth={1.8} />
            </div>
            <h4 className="text-xl font-semibold text-slate-800">{title}</h4>
          </div>

          <ArrowUpRight
            size={18}
            className="
                            text-slate-400
                            transition-all duration-200
                            group-hover:-translate-y-0.5
                            group-hover:translate-x-0.5
                            group-hover:text-emerald-800
                        "
          />
        </div>

        <p className="text-xs leading-relaxed text-slate-500">{description}</p>
      </CardContent>
    </Card>
  );
}
