import type { ReactNode } from "react";

import type { ColumnDef, RowData } from "@tanstack/react-table";

import { listingFeatures } from "@web/shared/constants/listing";

type CreateListingActionsColumnProps<TData> = {
  renderActions: (row: TData) => ReactNode;
};

export function createListingActionsColumn<TData extends RowData>({
  renderActions,
}: CreateListingActionsColumnProps<TData>): ColumnDef<
  typeof listingFeatures,
  TData
> {
  return {
    id: "actions",
    header: () => <div className="text-right">Ações</div>,
    cell: ({ row }) => (
      <div className="flex items-center justify-end gap-2">
        {renderActions(row.original)}
      </div>
    ),
  };
}
