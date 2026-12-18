import { useId, useState } from "react";
import { Controller } from "react-hook-form";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import type { LucideIcon } from "lucide-react";

import { Eye, EyeOff, CircleAlert } from "lucide-react";

// shadcn/ui
import { Input } from "@web/shared/components/ui/input";
import { Field, FieldError, FieldLabel } from "@web/shared/components/ui/field";

type TextFieldProps<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
> = {
  control: Control<TInput, TContext, TOutput>;
  name: FieldPath<TInput>;
  label?: string;
  placeholder: string;
  icon?: LucideIcon;
  type?: "text" | "email" | "password" | "number";
  autoComplete?: string;
  min?: number;
  max?: number;
};

export default function FormField<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
>({
  control,
  name,
  label,
  placeholder,
  icon: Icon,
  type = "text",
  autoComplete,
  min,
  max,
}: TextFieldProps<TInput, TContext, TOutput>) {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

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

          <div className="relative">
            {Icon && (
              <Icon
                aria-hidden="true"
                className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-500"
              />
            )}

            <Input
              {...field}
              id={id}
              type={inputType}
              placeholder={placeholder}
              autoComplete={autoComplete}
              min={type === "number" ? min : undefined}
              max={type === "number" ? max : undefined}
              aria-invalid={fieldState.invalid}
              className={`
                                h-12 rounded-lg
                                border-slate-200 bg-white
                                ${Icon && "pl-12"} text-sm shadow-sm
                                transition-all
                                placeholder:text-slate-500
                                ${isPassword ? "pr-12" : ""}
                            `}
            />

            {isPassword && (
              <button
                type="button"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((current) => !current)}
                className="
                                    absolute right-3 top-1/2
                                    -translate-y-1/2
                                    rounded-md p-1.5
                                    cursor-pointer
                                    text-slate-500
                                    transition-colors
                                    hover:bg-slate-100 hover:text-emerald-900
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-emerald-700/30
                                "
              >
                {showPassword ? (
                  <EyeOff className="size-5" />
                ) : (
                  <Eye className="size-5" />
                )}
              </button>
            )}
          </div>

          {fieldState.error && (
            <div className="text-red-600 flex gap-2">
              <CircleAlert className="size-3.5 shrink-0" />
              <FieldError
                id={`${id}-error`}
                errors={[fieldState.error]}
                className="
                                    flex items-center gap-1.5
                                    text-xs font-medium 
                                "
              />
            </div>
          )}
        </Field>
      )}
    />
  );
}
