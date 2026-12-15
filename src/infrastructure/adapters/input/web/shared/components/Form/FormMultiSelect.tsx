import { useId, useState } from "react";
import { Controller } from "react-hook-form";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import type { LucideIcon } from "lucide-react";

import { ChevronDown, CircleAlert } from "lucide-react";

// shadcn/ui
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@web/shared/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@web/shared/components/ui/command";

import { Button } from "@web/shared/components/ui/button";

import { Field, FieldError, FieldLabel } from "@web/shared/components/ui/field";

type SelectOption = {
  label: string;
  value: string;
};

type FormMultiSelectProps<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
> = {
  control: Control<TInput, TContext, TOutput>;
  name: FieldPath<TInput>;
  label?: string;
  placeholder: string;
  options: SelectOption[];
  icon?: LucideIcon;
  disabled?: boolean;
};

export default function FormMultiSelect<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
>({
  control,
  name,
  label,
  placeholder,
  options,
  icon: Icon,
  disabled = false,
}: FormMultiSelectProps<TInput, TContext, TOutput>) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selectedValues: string[] = Array.isArray(field.value)
          ? field.value
          : [];

        const selectedOptions = options.filter((option) =>
          selectedValues.includes(option.value),
        );

        function toggleOption(value: string) {
          const nextValues = selectedValues.includes(value)
            ? selectedValues.filter((item) => item !== value)
            : [...selectedValues, value];

          field.onChange(nextValues);
        }

        return (
          <Field data-invalid={fieldState.invalid}>
            {label && (
              <FieldLabel htmlFor={id} className="text-slate-700">
                {label}
              </FieldLabel>
            )}

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  id={id}
                  disabled={disabled}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                  className={`
                                        flex min-h-12 w-full items-center gap-2
                                        rounded-lg border border-slate-200
                                        bg-white px-4 py-2 shadow-sm
                                        text-sm
                                        transition-all
                                        cursor-pointer
                                        disabled:cursor-not-allowed disabled:opacity-50
                                        ${Icon ? "pl-12" : ""}
                                        ${fieldState.invalid ? "border-red-500" : ""}
                                `}
                >
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      className="
                                                absolute left-4 size-5
                                                text-slate-500
                                            "
                    />
                  )}

                  <div className="flex min-w-0 flex-1 items-center gap-2 text-left">
                    <span className="min-w-0 flex-1 truncate text-sm text-slate-700">
                      {selectedOptions.length > 0
                        ? `${selectedOptions.length} selecionado(s)`
                        : placeholder}
                    </span>

                    {selectedOptions.length > 0 && (
                      <span
                        className="
                                                shrink-0 rounded-md
                                                bg-emerald-50 px-2 py-1
                                                text-xs font-semibold text-emerald-700
                                            "
                      >
                        {selectedOptions.length}
                      </span>
                    )}
                  </div>

                  <ChevronDown className="size-4 shrink-0 text-slate-500" />
                </Button>
              </PopoverTrigger>

              <PopoverContent
                align="start"
                sideOffset={5}
                className="
                                    z-50 w-(--radix-popover-trigger-width)
                                    p-0 rounded-xl
                                    bg-white
                                    shadow-lg shadow-slate-900/10
                                    ring-1 ring-slate-200
                                "
              >
                <Command>
                  <CommandList
                    className="
                                            [scrollbar-color:#cbd5e1_transparent]
                                            max-h-64 overflow-y-auto
                                            scrollbar-thin
                                    "
                  >
                    <CommandEmpty>Nenhuma opção encontrada</CommandEmpty>

                    <CommandGroup className="flex flex-col gap-1.5 p-2">
                      {options.map((option, index) => {
                        const selected = selectedValues.includes(option.value);

                        return (
                          <>
                            <CommandItem
                              key={option.value}
                              value={option.value}
                              onSelect={() => toggleOption(option.value)}
                              data-checked={selected}
                              className="
                                                                flex items-center

                                                                min-h-10
                                                                rounded-md
                                                                border border-transparent

                                                                px-3 py-2

                                                                text-sm
                                                                font-normal
                                                                text-slate-700

                                                                outline-none
                                                                cursor-pointer
                                                                select-none

                                                                transition-all duration-150

                                                                data-[selected=true]:bg-emerald-100/60
                                                                data-[selected=true]:text-emerald-950

                                                                data-[checked=true]:border-emerald-300
                                                                data-[checked=true]:bg-emerald-100/60
                                                                data-[checked=true]:font-semibold
                                                                data-[checked=true]:text-emerald-950
                                                            "
                            >
                              {option.label}
                            </CommandItem>

                            {index < options.length - 1 && (
                              <hr className="mx-auto my-1 w-[99%] border-gray-200" />
                            )}
                          </>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>

                  {selectedValues.length > 0 && (
                    <div className="border-t border-slate-200 p-2">
                      <Button
                        onClick={() => field.onChange([])}
                        className="
                                                    w-full rounded-md px-3 py-6
                                                    text-sm font-medium
                                                    text-slate-500
                                                    transition-colors
                                                    hover:bg-red-50 hover:text-red-600
                                                    cursor-pointer
                                                "
                      >
                        Limpar seleções
                      </Button>
                    </div>
                  )}
                </Command>
              </PopoverContent>
            </Popover>

            {fieldState.error && (
              <div className="flex gap-2 text-red-600">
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
        );
      }}
    />
  );
}
