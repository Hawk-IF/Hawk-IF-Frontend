import { useId, Fragment } from "react";
import { Controller } from "react-hook-form";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { type LucideIcon, CircleAlert } from "lucide-react";
import InfiniteScrollTrigger from "@web/shared/components/InfiniteScrollTrigger";
import { useInfiniteScroll } from "@web/shared/hooks/useInfiniteScroll";

// shadcn/ui
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@web/shared/components/ui/select";

import { Field, FieldError, FieldLabel } from "@web/shared/components/ui/field";

type SelectOption = {
  label: string;
  value: string;
};

type FormSelectProps<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
> = {
  control: Control<TInput, TContext, TOutput>;
  name: FieldPath<TInput>;
  label?: string;
  placeholder: string;
  options: SelectOption[];
  onValueChange?: (value: string) => void;
  icon?: LucideIcon;
  disabled?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
};

export default function FormSelect<
  TInput extends FieldValues,
  TContext = unknown,
  TOutput extends FieldValues = TInput,
>({
  control,
  name,
  label,
  placeholder,
  options,
  onValueChange,
  icon: Icon,
  disabled = false,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}: FormSelectProps<TInput, TContext, TOutput>) {
  const id = useId();
  const { sentinelRef } = useInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
  });

  const hasOptions = options.length > 0;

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
                className="
                  absolute left-4 top-1/2 z-10
                  size-5 -translate-y-1/2
                  text-slate-500
                "
              />
            )}

            <Select
              name={field.name}
              value={field.value ?? ""}
              onValueChange={(value) => {
                field.onChange(value);
                onValueChange?.(value);
              }}
              disabled={disabled}
            >
              <SelectTrigger
                id={id}
                aria-invalid={fieldState.invalid}
                onBlur={field.onBlur}
                className={`
                  text-slate-500 text-sm shadow-sm
                  h-12! w-full rounded-lg
                  border-slate-200 bg-white
                  ${Icon && "pl-12"}
                  transition-all
                  shadow-sm
                  cursor-pointer
                `}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>

              <SelectContent
                position="popper"
                align="start"
                sideOffset={5}
                className="
                    z-50
                    w-(--radix-select-trigger-width)
                    max-h-64
                    overflow-y-auto
                    scrollbar-thin
                    [scrollbar-color:#cbd5e1_transparent]
                    rounded-xl
                    bg-white
                    shadow-lg shadow-slate-900/10
                    ring-1 ring-slate-200
                "
              >
                <div className="flex flex-col gap-1.5 p-2">
                  {hasOptions ? (
                    options.map((option, index) => (
                      <Fragment key={option.value}>
                        <SelectItem
                          value={option.value}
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
                            
                            data-highlighted:bg-emerald-100/60
                            data-highlighted:text-emerald-950
                            
                            data-[state=checked]:border-emerald-300
                            data-[state=checked]:bg-emerald-100/60
                            data-[state=checked]:font-semibold
                            data-[state=checked]:text-emerald-950
                        "
                        >
                          {option.label}
                        </SelectItem>

                        {index < options.length - 1 && (
                          <hr className="m-auto w-[99%] border-gray-200" />
                        )}
                      </Fragment>
                    ))
                  ) : (
                    <div className="py-6 text-center text-sm text-slate-500 select-none">
                      Nenhuma opção disponível
                    </div>
                  )}
                </div>

                {hasNextPage && (
                  <InfiniteScrollTrigger
                    sentinelRef={sentinelRef}
                    isFetchingNextPage={isFetchingNextPage}
                  />
                )}
              </SelectContent>
            </Select>
          </div>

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
      )}
    />
  );
}
