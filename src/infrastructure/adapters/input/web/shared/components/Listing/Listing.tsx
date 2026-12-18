// React & Routing
import { type ReactNode, useState } from "react";
import { useNavigate } from "react-router";

// UI & Icons
import { TextSearch, Plus, RotateCcw, LoaderCircle } from "lucide-react";
import { Button } from "@web/shared/components/ui/button";

// Forms & Validation
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import {
  type DefaultValues,
  type FieldValues,
  type UseFormReturn,
  useForm,
} from "react-hook-form";

// Data Fetching & Tables
import type { UseQueryResult } from "@tanstack/react-query";
import { type ColumnDef, type RowData } from "@tanstack/react-table";

// Constants & Application Types
import { listingFeatures } from "@web/shared/constants/listing";
import type {
  PaginationParams,
  PaginatedResult,
} from "@/src/application/ports/shared/Pagination";

// Components
import ListingFilters from "./ListingFilters";
import ListingTable from "./ListingTable";
import ListingPagination from "./ListingPagination";

type ListingProps<
  TData extends RowData,
  TInput extends FieldValues,
  TOutput extends FieldValues,
> = {
  schema: z.ZodType<TOutput, TInput>;

  defaultValues: DefaultValues<TInput>;

  renderFilters: (form: UseFormReturn<TInput, unknown, TOutput>) => ReactNode;

  columns: ColumnDef<typeof listingFeatures, TData>[];

  useListing: (
    params: TOutput & PaginationParams,
  ) => UseQueryResult<PaginatedResult<TData>, Error>;

  createAction?: {
    label: string;
    route: string;
  };

  pageSize?: number;
};

export function Listing<
  TData extends RowData,
  TInput extends FieldValues,
  TOutput extends FieldValues,
>({
  schema,
  defaultValues,
  renderFilters,
  columns,
  useListing,
  pageSize = 15,
  createAction,
}: ListingProps<TData, TInput, TOutput>) {
  const navigate = useNavigate();

  const [filters, setFilters] = useState<TOutput>(() =>
    schema.parse(defaultValues),
  );

  const [offset, setOffset] = useState(0);

  const form = useForm<TInput, unknown, TOutput>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const { data, isLoading, isFetching, isError, refetch } = useListing({
    ...filters,
    offset,
    limit: pageSize,
  });

  function handleSearch(values: TOutput) {
    setFilters(values);
    setOffset(0);
  }

  function handleClear() {
    form.reset(defaultValues);
    setFilters(schema.parse(defaultValues));
    setOffset(0);
  }

  function handlePageChange(page: number) {
    setOffset((page - 1) * pageSize);
  }

  return (
    <div className="flex flex-col gap-10">
      <ListingFilters
        form={form}
        renderFilters={renderFilters}
        onSubmit={handleSearch}
        onClear={handleClear}
      />

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          {createAction && (
            <Button
              onClick={() => navigate(createAction.route)}
              className="bg-emerald-900 hover:bg-emerald-800 p-5.5 text-white cursor-pointer transition-all hover:scale-102 shadow-sm hover:shadow-md"
            >
              <Plus className="size-4" />
              {createAction.label}
            </Button>
          )}

          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <TextSearch className="size-4" />
            </div>

            <p className="text-xs text-muted-foreground">
              {data?.total ?? 0}{" "}
              {data?.total && data.total === 1
                ? "registro encontrado"
                : "registros encontrados"}
            </p>
          </div>
        </div>

        {isError ? (
          <div
            role="alert"
            className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-white p-6 text-center"
          >
            <p className="text-sm font-medium text-red-700">
              Não foi possível carregar os registros.
            </p>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="p-5 cursor-pointer hover:scale-102 transition-all border-red-200 bg-white text-red-800 hover:bg-red-50 hover:text-red-900"
              onClick={() => void refetch()}
              aria-label="Tentar carregar os registros novamente"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              <span>Tentar novamente</span>
            </Button>
          </div>
        ) : (
          <ListingTable
            columns={columns}
            data={data?.data ?? []}
            isLoading={isLoading}
          />
        )}

        {isFetching && !isLoading && (
          <div className="flex items-center justify-center gap-2 py-2">
            <LoaderCircle className="size-4 animate-spin text-emerald-700" />

            <span className="text-sm font-medium text-emerald-800">
              Atualizando resultados...
            </span>
          </div>
        )}
        <ListingPagination
          offset={offset}
          limit={pageSize}
          total={data?.total ?? 0}
          onPageChange={handlePageChange}
        />
      </section>
    </div>
  );
}
