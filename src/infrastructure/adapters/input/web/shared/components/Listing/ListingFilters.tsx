import type { ReactNode } from "react";
import {
  type FieldValues,
  type UseFormReturn,
  FormProvider,
} from "react-hook-form";
import { Filter, FilterX } from "lucide-react";

import { Button } from "@web/shared/components/ui/button";

type ListingFiltersProps<
  TInput extends FieldValues,
  TOutput extends FieldValues,
> = {
  form: UseFormReturn<TInput, unknown, TOutput>;

  renderFilters: (form: UseFormReturn<TInput, unknown, TOutput>) => ReactNode;

  onClear: () => void;
  onSubmit: (values: TOutput) => void;
};

export default function ListingFilters<
  TInput extends FieldValues,
  TOutput extends FieldValues,
>({
  form,
  renderFilters,
  onClear,
  onSubmit,
}: ListingFiltersProps<TInput, TOutput>) {
  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        {renderFilters(form)}
        <div className="flex gap-4">
          <Button
            type="submit"
            className="bg-emerald-900 hover:bg-emerald-800 p-5.5 text-white cursor-pointer transition-all hover:scale-102 shadow-sm hover:shadow-md"
          >
            <Filter /> Filtrar
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onClear}
            className="border-slate-200 hover:border-slate-300 p-5.5 cursor-pointer transition-all hover:scale-102 shadow-sm hover:shadow-md text-emerald-900"
          >
            <FilterX /> Limpar
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
