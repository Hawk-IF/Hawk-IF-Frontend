import { useMemo } from "react";
import type { Control } from "react-hook-form";

import type {
  FloorsFiltersInput,
  FloorsFiltersOutput,
} from "@web/features/floors/schemas/FloorsSchema";

import { useSectionsInfinite } from "@web/shared/hooks/useSectionsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormMultiSelect from "@web/shared/components/Form/FormMultiSelect";

import { Search } from "lucide-react";

type FloorsFiltersProps = {
  control: Control<FloorsFiltersInput, unknown, FloorsFiltersOutput>;
};

export function FloorsFilters({ control }: FloorsFiltersProps) {
  const sectionsQuery = useSectionsInfinite();

  const sectionsOptions = useMemo(
    () =>
      sectionsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((element) => {
          const value = element.section.id?.value;

          if (!value || !element.section.name) return [];

          return [
            {
              label: element.section.name,
              value,
            },
          ];
        }),
      ) ?? [],
    [sectionsQuery.data],
  );

  return (
    <div className="grid grid-cols-[2fr_1fr] gap-4">
      <FormField
        control={control}
        name="search"
        icon={Search}
        placeholder="Buscar andar..."
      />

      <FormMultiSelect
        control={control}
        name="sections_id"
        placeholder="Todos os blocos"
        options={sectionsOptions}
        hasNextPage={sectionsQuery.hasNextPage}
        isFetchingNextPage={sectionsQuery.isFetchingNextPage}
        onLoadMore={sectionsQuery.fetchNextPage}
      />
    </div>
  );
}
