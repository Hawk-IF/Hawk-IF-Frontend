import { Listing } from "@web/shared/components/Listing/Listing";

import { CampusesFiltersSchema } from "@web/features/campuses/schemas/CampusesSchema";

import {
  CampusesFiltersDefaultValues,
  CampusesColumns,
} from "@web/features/campuses/constants/ListCampuses";

import type {
  CampusesFiltersInput,
  CampusesFiltersOutput,
} from "@web/features/campuses/schemas/CampusesSchema";

import type { CampusListItem } from "@web/features/campuses/constants/ListCampuses";

import { CampusesFilters } from "@web/features/campuses/components/CampusesFilters";

import { useFindCampuses } from "@web/features/campuses/hooks/useFindCampuses";

import { useRoutes } from "@web/shared/contexts/RoutesContext";

export default function ListCampusesPage() {
  const { routes } = useRoutes();

  return (
    <Listing<CampusListItem, CampusesFiltersInput, CampusesFiltersOutput>
      schema={CampusesFiltersSchema}
      defaultValues={CampusesFiltersDefaultValues}
      columns={CampusesColumns}
      useListing={useFindCampuses}
      renderFilters={(form) => <CampusesFilters control={form.control} />}
      createAction={{
        label: "Criar Campus",
        route: routes.CREATE_CAMPUS.path,
      }}
    />
  );
}
