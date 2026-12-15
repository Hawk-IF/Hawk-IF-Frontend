import {
  flexRender,
  useTable,
  type RowData,
  type TableFeatures,
  type ColumnDef,
} from "@tanstack/react-table";

import { SearchX, LoaderCircle } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@web/shared/components/ui/table";

import { listingFeatures } from "@web/shared/constants/listing";
import { cn } from "cn";

type ListingTableProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> = {
  columns: ColumnDef<TFeatures, TData>[];
  data: TData[];
  isLoading?: boolean;
  isFetching?: boolean;
};

export default function ListingTable<TData extends RowData>({
  columns,
  data,
  isLoading,
  isFetching,
}: ListingTableProps<typeof listingFeatures, TData>) {
  const table = useTable({
    features: listingFeatures,
    columns,
    data,
  });

  return (
    <Table className="overflow-hidden bg-white">
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow
            key={headerGroup.id}
            className="border-b border-slate-200 bg-white"
          >
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                className={cn(
                  "h-12 px-5 text-xs font-semibold uppercase tracking-wide text-slate-500",
                  header.column.columnDef.meta?.headerClassName,
                )}
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-40">
              <div className="flex flex-col items-center justify-center gap-3">
                <LoaderCircle className="size-6 animate-spin text-emerald-700" />

                <span className="text-sm font-medium text-slate-600">
                  Carregando registros...
                </span>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          <>
            {isFetching && (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  className="border-b border-emerald-100 bg-emerald-50/60 py-2"
                >
                  <div className="flex items-center justify-center gap-2 text-xs font-medium text-emerald-700">
                    <LoaderCircle className="size-3.5 animate-spin" />
                    Atualizando resultados...
                  </div>
                </TableCell>
              </TableRow>
            )}

            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-100 transition-colors hover:bg-emerald-100/40 data-[state=selected]:bg-emerald-50"
                >
                  {row.getAllCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        "px-5 py-4 text-sm text-slate-600",
                        cell.column.columnDef.meta?.cellClassName,
                      )}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  className="h-56 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="flex size-11 items-center justify-center rounded-full bg-slate-100">
                      <SearchX className="size-5 text-slate-400" />
                    </div>

                    <span className="font-medium text-slate-700">
                      Nenhum registro encontrado
                    </span>

                    <span className="text-sm text-slate-400">
                      Tente alterar os filtros ou realizar uma nova busca.
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </>
        )}
      </TableBody>
    </Table>
  );
}
