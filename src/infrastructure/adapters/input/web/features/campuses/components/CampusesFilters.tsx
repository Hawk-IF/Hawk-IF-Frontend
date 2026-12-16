import { useMemo } from "react";
import type { Control } from "react-hook-form";

import type {
  CampusesFiltersInput,
  CampusesFiltersOutput,
} from "@web/features/campuses/schemas/CampusesSchema";

import { useInstitutionsInfinite } from "@web/shared/hooks/useInstitutionsInfinite";

import FormSelect from "@web/shared/components/Form/FormSelect";

type CampusesFiltersProps = {
  control: Control<CampusesFiltersInput, unknown, CampusesFiltersOutput>;
};

export function CampusesFilters({ control }: CampusesFiltersProps) {
  const institutionsQuery = useInstitutionsInfinite();

  const institutionsOptions = useMemo(
    () =>
      institutionsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((institution) => {
          const value = institution.id?.value;

          if (!value || !institution.name) return [];

          return [
            {
              label: institution.name,
              value,
            },
          ];
        }),
      ) ?? [],
    [institutionsQuery.data],
  );

  return (
    <div className="grid grid-cols-[1fr] gap-4">
      <FormSelect
        control={control}
        name="institution_id"
        placeholder="Todas as instituições"
        options={institutionsOptions}
        hasNextPage={institutionsQuery.hasNextPage}
        isFetchingNextPage={institutionsQuery.isFetchingNextPage}
        onLoadMore={institutionsQuery.fetchNextPage}
      />
    </div>
  );
}
