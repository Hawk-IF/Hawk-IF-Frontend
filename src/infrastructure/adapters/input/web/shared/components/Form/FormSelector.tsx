import { Controller } from "react-hook-form";
import type {
  Control,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";
import type { LucideIcon } from "lucide-react";

import { cn } from "@web/shared/lib/utils";

// shadcn/ui
import {
  RadioGroup,
  RadioGroupItem,
} from "@web/shared/components/ui/radio-group";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@web/shared/components/ui/field";

export type SelectorOption<TValue> = {
  label: string;
  value: TValue;
  description?: string;
  className?: string;
  dotClassName?: string;
  labelClassName?: string;
};

type FormSelectorProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  control: Control<TFieldValues>;
  name: TName;
  title: string;
  description?: string;
  icon?: LucideIcon;
  options: SelectorOption<FieldPathValue<TFieldValues, TName>>[];
  className?: string;
  optionClassName?: string;
  disabled?: boolean;
};

export function FormSelector<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  title,
  description,
  icon: Icon,
  options,
  className,
  optionClassName,
  disabled = false,
}: FormSelectorProps<TFieldValues, TName>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field className={cn("space-y-4 pt-1", className)}>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-emerald-800/8 p-3">
              {Icon && <Icon className="size-5 text-green-900" />}
            </div>

            <div>
              <FieldLabel className="text-sm font-semibold text-slate-900">
                {title}
              </FieldLabel>

              {description && (
                <FieldDescription className="text-xs text-slate-500">
                  {description}
                </FieldDescription>
              )}
            </div>
          </div>

          <RadioGroup
            name={field.name}
            value={field.value == null ? "" : String(field.value)}
            onValueChange={(value) => {
              const option = options.find(
                (option) => String(option.value) === value,
              );

              if (option) field.onChange(option.value);
            }}
            onBlur={field.onBlur}
            disabled={disabled}
            className={"flex gap-3 justify-between"}
          >
            {options.map((option, index) => {
              const selected = field.value === option.value;
              const id = `${field.name}-${index}`;

              return (
                <FieldLabel
                  key={String(option.value)}
                  htmlFor={id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-all",
                    option.className,
                    selected && "ring-2 ring-offset-1",
                    disabled && "cursor-not-allowed opacity-50",
                    optionClassName,
                  )}
                >
                  <RadioGroupItem
                    id={id}
                    value={String(option.value)}
                    className="hidden"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      {option.dotClassName && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-3.5 shrink-0 rounded-full",
                            option.dotClassName,
                          )}
                        />
                      )}

                      <span
                        className={cn(
                          "text-sm font-semibold leading-tight",
                          option.labelClassName,
                        )}
                      >
                        {option.label}
                      </span>
                    </div>

                    {option.description && (
                      <p className="mt-1 text-xs text-slate-600">
                        {option.description}
                      </p>
                    )}
                  </div>
                </FieldLabel>
              );
            })}
          </RadioGroup>

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
}
