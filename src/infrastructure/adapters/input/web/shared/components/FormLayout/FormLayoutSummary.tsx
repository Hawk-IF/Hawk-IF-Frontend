import { useWatch } from "react-hook-form";
import type { Control, FieldValues } from "react-hook-form";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@web/shared/components/ui/card";

import type { FormLayoutSummaryProps } from "@web/shared/types/form-layout.types";

type Props<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput,
> = FormLayoutSummaryProps<TInput> & {
  control: Control<TInput, unknown, TOutput>;
};

export function FormLayoutSummary<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput,
>({
  control,
  icon: Icon,
  title = "Resumo",
  description = "Confira as informações antes de salvar.",
  items,
}: Props<TInput, TOutput>) {
  const values = useWatch({ control });
  const summaryItems = items(values);

  return (
    <Card className="h-fit overflow-hidden border-slate-200 p-0 shadow-sm ring-1 ring-slate-200/80">
      <CardHeader className="flex flex-row items-center gap-4 border-b border-emerald-900/10 bg-emerald-800/10 px-6 py-6">
        {Icon && (
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-emerald-800/10 text-emerald-900">
            <Icon className="size-6" />
          </div>
        )}

        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold text-emerald-950">
            {title}
          </CardTitle>
          <p className="text-sm text-slate-600">{description}</p>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="divide-y divide-slate-200">
          <div className="bg-slate-50/80 px-6 py-3">
            <span className="text-[11px] font-semibold tracking-wider text-emerald-800 uppercase">
              PRÉ-VISUALIZAÇÃO
            </span>
            <p className="text-xs text-slate-500">
              As informações preenchidas aparecerão aqui.
            </p>
          </div>

          {summaryItems.map((item, index) => (
            <div
              key={`${item.label}-${index}`}
              className="flex items-center gap-3 px-6 py-4 transition-colors hover:bg-slate-50/60"
            >
              {item.icon && (
                <item.icon className="mt-0.5 size-4 shrink-0 text-emerald-800" />
              )}

              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-sm font-medium text-slate-800">
                  {item.label}
                </p>

                <div className="wrap-break-words text-xs text-slate-600">
                  {item.value ?? "—"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
