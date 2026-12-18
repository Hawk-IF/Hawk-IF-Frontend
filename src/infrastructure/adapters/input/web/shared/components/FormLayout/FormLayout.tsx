import { FormProvider, useForm } from "react-hook-form";
import type {
  DefaultValues,
  FieldValues,
  Resolver,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import type { ReactNode } from "react";

import { FormLayoutForm } from "./FormLayoutForm";
import { FormLayoutSummary } from "./FormLayoutSummary";

import type { FormLayoutSummaryProps } from "@web/shared/types/form-layout.types";
import type { LucideIcon } from "lucide-react";

type FormLayoutProps<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput,
> = {
  icon?: LucideIcon;
  title: string;
  description?: string;

  defaultValues?: DefaultValues<TInput>;
  resolver?: Resolver<TInput, unknown, TOutput>;
  onSubmit: SubmitHandler<TOutput>;

  children: (form: UseFormReturn<TInput, unknown, TOutput>) => ReactNode;

  summary?: FormLayoutSummaryProps<TInput>;

  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
};

export function FormLayout<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput,
>({
  icon: Icon,
  title,
  description,
  defaultValues,
  resolver,
  onSubmit,
  children,
  summary,
  submitLabel,
  cancelLabel,
  onCancel,
}: FormLayoutProps<TInput, TOutput>) {
  const form = useForm<TInput, unknown, TOutput>({
    defaultValues,
    resolver,
  });

  return (
    <FormProvider {...form}>
      <div className="relative grid grid-cols-[5fr_2fr] gap-15">
        <div className="flex flex-col gap-6 bg-white border border-slate-200 rounded-2xl p-5">
          <header className="flex gap-4 items-center">
            <div className="rounded-full bg-emerald-800/8 p-4">
              {Icon && <Icon className="size-9 text-green-900" />}
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
              )}
            </div>
          </header>
          <div className="h-full">
            <FormLayoutForm
              onSubmit={form.handleSubmit(onSubmit)}
              submitLabel={submitLabel}
              cancelLabel={cancelLabel}
              isSubmitting={form.formState.isSubmitting}
              onCancel={onCancel}
            >
              {children(form)}
            </FormLayoutForm>
          </div>
        </div>
        {summary && (
          <aside className="sticky">
            <FormLayoutSummary
              {...summary}
              icon={Icon}
              control={form.control}
            />
          </aside>
        )}
      </div>
    </FormProvider>
  );
}
