import { Card, CardContent } from "@web/shared/components/ui/card";
import { type LucideIcon, Loader2 } from "lucide-react";

export type StatusRoomVariant = "used" | "free" | "inaccessible" | "neutral";

const variantStyles: Record<
  StatusRoomVariant,
  { badgeBg: string; iconColor: string }
> = {
  used: {
    badgeBg: "bg-red-100/80",
    iconColor: "text-red-900",
  },
  free: {
    badgeBg: "bg-emerald-100/80",
    iconColor: "text-emerald-900",
  },
  inaccessible: {
    badgeBg: "bg-amber-100/80",
    iconColor: "text-amber-900",
  },
  neutral: {
    badgeBg: "bg-slate-200/80",
    iconColor: "text-slate-700",
  },
};
type StatusRoomCardProps = {
  label: string;
  value?: number | null;
  icon: LucideIcon;
  variant?: StatusRoomVariant;
  isLoading?: boolean;
};

export default function StatusRoomCard({
  label,
  value,
  icon: Icon,
  variant = "neutral",
  isLoading = false,
}: StatusRoomCardProps) {
  const styles = variantStyles[variant];

  return (
    <Card className="bg-white rounded-2xl ring-slate-200 shadow-md">
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full animate-pulse ${styles.badgeBg} ${styles.iconColor}`}
        >
          <Icon className="size-10" />
        </div>

        <div className="min-w-0">
          {isLoading || value == null ? (
            <div className="flex h-8 items-center">
              <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
            </div>
          ) : (
            <p className="text-4xl font-bold leading-tight text-slate-900">
              {value}
            </p>
          )}
          <p className="truncate text-sm font-normal text-slate-600">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
