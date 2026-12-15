import { Listing } from "@web/shared/components/Listing/Listing";

import { FloorsFiltersSchema } from "@web/features/floors/schemas/FloorsSchema";

import {
  FloorsFiltersDefaultValues,
  FloorsColumns,
} from "@web/features/floors/constants/ListFloors";

import type {
  FloorsFiltersInput,
  FloorsFiltersOutput,
} from "@web/features/floors/schemas/FloorsSchema";

import type { FloorListItem } from "@web/features/floors/constants/ListFloors";

import { FloorsFilters } from "@web/features/floors/components/FloorsFilters";

import { useFindFloors } from "@web/features/floors/hooks/useFindFloors";

import { useRoutes } from "@web/shared/contexts/RoutesContext";

export default function ListFloorsPage() {
  const { routes } = useRoutes();

  return (
    <Listing<FloorListItem, FloorsFiltersInput, FloorsFiltersOutput>
      schema={FloorsFiltersSchema}
      defaultValues={FloorsFiltersDefaultValues}
      columns={FloorsColumns}
      useListing={useFindFloors}
      renderFilters={(form) => <FloorsFilters control={form.control} />}
      createAction={{
        label: "Criar Andar",
        route: routes.CREATE_FLOOR.path,
      }}
    />
  );
}
