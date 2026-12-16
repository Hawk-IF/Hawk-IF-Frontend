import { useMemo } from "react";
import type { Control } from "react-hook-form";

import type {
  DevicesFiltersInput,
  DevicesFiltersOutput,
} from "@web/features/devices/schemas/DevicesSchema";

import { useRoomsInfinite } from "@web/shared/hooks/useRoomsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormMultiSelect from "@web/shared/components/Form/FormMultiSelect";

import { Search } from "lucide-react";

type DevicesFiltersProps = {
  control: Control<DevicesFiltersInput, unknown, DevicesFiltersOutput>;
};

export function DevicesFilters({ control }: DevicesFiltersProps) {
  const roomsQuery = useRoomsInfinite();

  const roomsOptions = useMemo(
    () =>
      roomsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((element) => {
          const value = element.room.id?.value;

          if (!value || !element.room.number) return [];

          return [
            {
              label: String(element.room.number),
              value,
            },
          ];
        }),
      ) ?? [],
    [roomsQuery.data],
  );

  return (
    <div className="grid grid-cols-[2fr_1fr] gap-4">
      <FormField
        control={control}
        name="search"
        icon={Search}
        placeholder="Buscar dispositivo..."
      />

      <FormMultiSelect
        control={control}
        name="rooms_id"
        placeholder="Todas as Salas"
        options={roomsOptions}
        hasNextPage={roomsQuery.hasNextPage}
        isFetchingNextPage={roomsQuery.isFetchingNextPage}
        onLoadMore={roomsQuery.fetchNextPage}
      />
    </div>
  );
}
