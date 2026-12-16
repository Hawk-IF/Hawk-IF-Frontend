import { useMemo, useEffect } from "react";
import { useWatch } from "react-hook-form";
import type { Control, UseFormSetValue } from "react-hook-form";

import type {
  RoomsFiltersInput,
  RoomsFiltersOutput,
} from "@web/features/rooms/schemas/RoomsSchema";
import { useSectionsInfinite } from "@web/shared/hooks/useSectionsInfinite";
import { useFloorsInfinite } from "@web/shared/hooks/useFloorsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormMultiSelect from "@web/shared/components/Form/FormMultiSelect";

import { Search } from "lucide-react";
import { RoomsStatus } from "@domain/entities/enums/RoomsStatus";
import { RoomsStatusEnumMapper } from "@web/shared/utils/mappers/RoomsStatusEnumMapper";

type RoomsFiltersProps = {
  control: Control<RoomsFiltersInput, unknown, RoomsFiltersOutput>;
  setValue: UseFormSetValue<RoomsFiltersInput>;
  isSubmitted: boolean;
};

export function RoomsFilters({
  control,
  setValue,
  isSubmitted,
}: RoomsFiltersProps) {
  const selectedSections = useWatch({
    control,
    name: "sections_id",
    defaultValue: [],
  });

  useEffect(() => {
    setValue("floors_id", [], {
      shouldValidate: isSubmitted,
    });
  }, [selectedSections, setValue, isSubmitted]);

  const sectionsQuery = useSectionsInfinite();

  const floorsQuery = useFloorsInfinite(selectedSections);

  const sectionsOptions = useMemo(() => {
    return (
      sectionsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((element) => {
          const value = element.section.id?.value;
          if (!value || !element.section.name) return [];

          return [{ label: element.section.name, value }];
        }),
      ) ?? []
    );
  }, [sectionsQuery.data]);

  const floorsOptions = useMemo(() => {
    return (
      floorsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((element) => {
          const value = element.floor.id?.value;
          if (!value || !element.floor.number) return [];

          return [
            {
              label: `${String(element.floor.number)} - ${element.section.name}`,
              value,
            },
          ];
        }),
      ) ?? []
    );
  }, [floorsQuery.data]);

  return (
    <div className="grid grid-cols-[1fr_1fr] gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr]">
      <FormField
        control={control}
        name="search"
        icon={Search}
        placeholder="Buscar sala"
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

      <FormMultiSelect
        control={control}
        name="floors_id"
        placeholder="Todos os andares"
        disabled={!selectedSections.length || floorsQuery.isLoading}
        options={!selectedSections.length ? [] : floorsOptions}
        hasNextPage={floorsQuery.hasNextPage}
        isFetchingNextPage={floorsQuery.isFetchingNextPage}
        onLoadMore={floorsQuery.fetchNextPage}
      />

      <FormMultiSelect
        control={control}
        name="status"
        placeholder="Todos os status"
        options={Object.values(RoomsStatus).map((status) => ({
          label: RoomsStatusEnumMapper.map(status)!,
          value: status,
        }))}
      />
    </div>
  );
}
