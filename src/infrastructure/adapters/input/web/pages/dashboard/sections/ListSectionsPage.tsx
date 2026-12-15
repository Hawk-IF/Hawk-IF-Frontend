import { Listing } from "@web/shared/components/Listing/Listing";

import { SectionsFiltersSchema } from "@web/features/sections/schemas/SectionsSchema";

import {
  SectionsFiltersDefaultValues,
  SectionsColumns,
} from "@web/features/sections/constants/ListSections";

import type {
  SectionsFiltersInput,
  SectionsFiltersOutput,
} from "@web/features/sections/schemas/SectionsSchema";

import type { SectionListItem } from "@web/features/sections/constants/ListSections";

import { SectionsFilters } from "@web/features/sections/components/SectionsFilters";

import { useFindSections } from "@web/features/sections/hooks/useFindSections";

import { useRoutes } from "@web/shared/contexts/RoutesContext";

export default function ListSectionsPage() {
  const { routes } = useRoutes();

  return (
    <Listing<SectionListItem, SectionsFiltersInput, SectionsFiltersOutput>
      schema={SectionsFiltersSchema}
      defaultValues={SectionsFiltersDefaultValues}
      columns={SectionsColumns}
      useListing={useFindSections}
      renderFilters={(form) => <SectionsFilters control={form.control} />}
      createAction={{
        label: "Criar Bloco",
        route: routes.CREATE_SECTION.path,
      }}
    />
  );
}
