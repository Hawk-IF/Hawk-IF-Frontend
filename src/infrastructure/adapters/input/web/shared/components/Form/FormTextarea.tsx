import { useId } from "react";
import { Controller } from "react-hook-form";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import type { LucideIcon } from "lucide-react";

import { CircleAlert } from "lucide-react";

// shadcn/ui
import { Textarea } from "@web/shared/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@web/shared/components/ui/field";

type TextareaFieldProps<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
> = {
  control: Control<TInput, TContext, TOutput>;
  name: FieldPath<TInput>;
  label?: string;
  placeholder: string;
  icon?: LucideIcon;
  rows?: number;
};

export default function FormTextarea<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
>({
  control,
  name,
  label,
  placeholder,
  rows = 4,
}: TextareaFieldProps<TInput, TContext, TOutput>) {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {label && (
            <FieldLabel htmlFor={id} className="text-slate-700">
              {label}
            </FieldLabel>
          )}

          <Textarea
            {...field}
            id={id}
            rows={rows}
            placeholder={placeholder}
            aria-invalid={fieldState.invalid}
            className="
                            min-h-12 rounded-lg
                            border-slate-200 bg-white
                            text-sm shadow-sm
                            transition-all
                            placeholder:text-slate-500
                            focus-visible:ring-emerald-700/30
                            resize-y
                            "
            value={field.value ?? ""}
          />

          {fieldState.error && (
            <div className="flex gap-2 text-red-600">
              <CircleAlert className="size-3.5 shrink-0" />

              <FieldError
                id={`${id}-error`}
                errors={[fieldState.error]}
                className="flex items-center gap-1.5 text-xs font-medium"
              />
            </div>
          )}
        </Field>
      )}
    />
  );
}
