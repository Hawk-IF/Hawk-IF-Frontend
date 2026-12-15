import type { DefaultValues } from "react-hook-form";
import type { ColumnDef } from "@tanstack/react-table";

import type { SectionsFiltersInput } from "@web/features/sections/schemas/SectionsSchema";

import type Section from "@domain/entities/locations/SectionEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

import ListingActions from "@web/shared/components/Listing/ListingActions";

import { FileSearchCorner, Pencil } from "lucide-react";

import { createListingActionsColumn } from "@web/shared/utils/listing/CreateListingActionsColumn";
import { listingFeatures } from "@web/shared/constants/listing";

export type SectionListItem = { section: Section; campus: Campus };

export const SectionsFiltersDefaultValues: DefaultValues<SectionsFiltersInput> =
  {
    search: "",
    campuses_id: [],
  };

export const SectionsColumns: ColumnDef<
  typeof listingFeatures,
  SectionListItem
>[] = [
  {
    id: "name",
    accessorFn: (row): unknown => row.section.name,
    header: "Nome",
  },
  {
    id: "campus",
    accessorFn: (row): unknown => row.campus.name,
    header: "Campus",
  },
  createListingActionsColumn<SectionListItem>({
    renderActions: (row) => (
      <ListingActions
        actions={[
          {
            label: "Visualizar bloco",
            route: row.section.id
              ? `/organization/sections/${row.section.id.value}`
              : null,
            icon: FileSearchCorner,
          },
          {
            label: "Editar bloco",
            route: row.section.id
              ? `/organization/sections/${row.section.id.value}/edit`
              : null,
            icon: Pencil,
          },
        ]}
      />
    ),
  }),
];
