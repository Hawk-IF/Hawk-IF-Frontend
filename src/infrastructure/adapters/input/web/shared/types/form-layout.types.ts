import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { DeepPartialSkipArrayKey } from "react-hook-form";

export type FormLayoutSummaryItem = {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
};

export type FormLayoutSummaryProps<TValues> = {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  items: (values: DeepPartialSkipArrayKey<TValues>) => FormLayoutSummaryItem[];
};
