import { useMemo } from "react";
import type { Control } from "react-hook-form";

import type {
  SectionsFiltersInput,
  SectionsFiltersOutput,
} from "@web/features/sections/schemas/SectionsSchema";

import { useCampusInfinite } from "@web/shared/hooks/useCampusInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormMultiSelect from "@web/shared/components/Form/FormMultiSelect";

import { Search } from "lucide-react";

type SectionsFiltersProps = {
  control: Control<SectionsFiltersInput, unknown, SectionsFiltersOutput>;
};

export function SectionsFilters({ control }: SectionsFiltersProps) {
  const campusesQuery = useCampusInfinite();

  const campusesOptions = useMemo(
    () =>
      campusesQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((element) => {
          const value = element.campus.id?.value;

          if (!value || !element.campus.name) return [];

          return [
            {
              label: element.campus.name,
              value,
            },
          ];
        }),
      ) ?? [],
    [campusesQuery.data],
  );

  return (
    <div className="grid grid-cols-[2fr_1fr] gap-4">
      <FormField
        control={control}
        name="search"
        icon={Search}
        placeholder="Buscar bloco..."
      />

      <FormMultiSelect
        control={control}
        name="campuses_id"
        placeholder="Todos os campus"
        options={campusesOptions}
        hasNextPage={campusesQuery.hasNextPage}
        isFetchingNextPage={campusesQuery.isFetchingNextPage}
        onLoadMore={campusesQuery.fetchNextPage}
      />
    </div>
  );
}
