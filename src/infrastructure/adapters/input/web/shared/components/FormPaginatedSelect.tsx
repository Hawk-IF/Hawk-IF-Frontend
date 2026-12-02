import { useEffect, useState, type ComponentProps } from "react";
import type { FieldValues } from "react-hook-form";
import { Loader2 } from "lucide-react";

import FormSelect from "./FormSelect";

type FormPaginatedSelectProps<T extends FieldValues> = Omit<
  ComponentProps<typeof FormSelect<T>>,
  "children"
> & {
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
};

export default function FormPaginatedSelect<T extends FieldValues>({
  hasNextPage = false,
  isFetchingNextPage = false,
  onLoadMore,
  options,
  ...props
}: FormPaginatedSelectProps<T>) {
  const [sentinel, setSentinel] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sentinel || !hasNextPage || isFetchingNextPage || !onLoadMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      {
        root: null,
        threshold: 0.1,
      },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [sentinel, hasNextPage, isFetchingNextPage, onLoadMore, options.length]);

  return (
    <FormSelect {...props} options={options}>
      {hasNextPage && (
        <div
          ref={setSentinel}
          className="flex items-center justify-center py-2 text-xs text-slate-500"
        >
          {isFetchingNextPage ? (
            <span className="flex items-center gap-1.5">
              <Loader2 className="size-3.5 animate-spin text-emerald-700" />
              Carregando mais...
            </span>
          ) : (
            <span>Role para carregar mais</span>
          )}
        </div>
      )}
    </FormSelect>
  );
}
