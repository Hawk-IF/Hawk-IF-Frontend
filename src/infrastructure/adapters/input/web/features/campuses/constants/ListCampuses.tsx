import type { DefaultValues } from "react-hook-form";
import type { ColumnDef } from "@tanstack/react-table";

import type { CampusesFiltersInput } from "@web/features/campuses/schemas/CampusesSchema";

import type Campus from "@domain/entities/locations/CampusEntity";
import type Institution from "@/src/domain/entities/locations/InstitutionEntity";

import ListingActions from "@web/shared/components/Listing/ListingActions";

import { FileSearchCorner, Pencil } from "lucide-react";

import { createListingActionsColumn } from "@web/shared/utils/listing/CreateListingActionsColumn";
import { listingFeatures } from "@web/shared/constants/listing";

export type CampusListItem = { campus: Campus; institution: Institution };

export const CampusesFiltersDefaultValues: DefaultValues<CampusesFiltersInput> =
  {
    institution_id: "",
  };

export const CampusesColumns: ColumnDef<
  typeof listingFeatures,
  CampusListItem
>[] = [
  {
    id: "name",
    accessorFn: (row): unknown => row.campus.name,
    header: "Nome",
  },
  {
    id: "acronym",
    accessorFn: (row): unknown => row.campus.acronym,
    header: "Acrónimo",
  },
  {
    id: "institution",
    accessorFn: (row): unknown => row.institution.name,
    header: "Instituição",
  },
  createListingActionsColumn<CampusListItem>({
    renderActions: (row) => (
      <ListingActions
        actions={[
          {
            label: "Visualizar campus",
            route: row.campus.id
              ? `/organization/campuses/${row.campus.id.value}`
              : null,
            icon: FileSearchCorner,
          },
          {
            label: "Editar campus",
            route: row.campus.id
              ? `/organization/campuses/${row.campus.id.value}/edit`
              : null,
            icon: Pencil,
          },
        ]}
      />
    ),
  }),
];
