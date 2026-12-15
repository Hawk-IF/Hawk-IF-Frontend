import type { DefaultValues } from "react-hook-form";
import type { ColumnDef } from "@tanstack/react-table";

import type { FloorsFiltersInput } from "@web/features/floors/schemas/FloorsSchema";

import type Floor from "@/src/domain/entities/locations/FloorEntity";
import type Section from "@/src/domain/entities/locations/SectionEntity";

import ListingActions from "@web/shared/components/Listing/ListingActions";

import { FileSearchCorner, Pencil } from "lucide-react";

import { createListingActionsColumn } from "@web/shared/utils/listing/CreateListingActionsColumn";
import { listingFeatures } from "@web/shared/constants/listing";

export type FloorListItem = { floor: Floor; section: Section };

export const FloorsFiltersDefaultValues: DefaultValues<FloorsFiltersInput> = {
  search: "",
  sections_id: [],
};

export const FloorsColumns: ColumnDef<typeof listingFeatures, FloorListItem>[] =
  [
    {
      id: "number",
      accessorFn: (row): unknown => row.floor.number,
      header: "Nº",
    },
    {
      id: "section",
      accessorFn: (row): unknown => row.section.name,
      header: "Bloco",
    },
    createListingActionsColumn<FloorListItem>({
      renderActions: (row) => (
        <ListingActions
          actions={[
            {
              label: "Visualizar andar",
              route: row.floor.id
                ? `/organization/floors/${row.floor.id.value}`
                : null,
              icon: FileSearchCorner,
            },
            {
              label: "Editar andar",
              route: row.floor.id
                ? `/organization/floors/${row.floor.id.value}/edit`
                : null,
              icon: Pencil,
            },
          ]}
        />
      ),
    }),
  ];
