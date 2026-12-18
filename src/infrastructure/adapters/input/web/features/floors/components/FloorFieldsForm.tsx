import { useMemo } from "react";
import { useFormContext } from "react-hook-form";

import { Building } from "lucide-react";

import type { FloorsFormInput } from "../schemas/FloorsSchema";

import { useSectionsInfinite } from "@web/shared/hooks/useSectionsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormSelect from "@web/shared/components/Form/FormSelect";

export function FloorFieldsForm() {
  const { control } = useFormContext<FloorsFormInput>();

  const sectionsQuery = useSectionsInfinite();

  const sectionsOptions = useMemo(
    () =>
      sectionsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap(({ section }) => {
          const value = section.id?.value;

          if (!value || !section.name) return [];

          return [{ label: section.name, value }];
        }),
      ) ?? [],
    [sectionsQuery.data],
  );

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
      <FormField
        control={control}
        name="number"
        type="number"
        label="Andar"
        placeholder="Ex: 1"
        min={0}
      />

      <FormSelect
        control={control}
        name="section_id"
        label="Bloco"
        placeholder="Selecione o bloco"
        icon={Building}
        options={sectionsOptions}
        hasNextPage={sectionsQuery.hasNextPage}
        isFetchingNextPage={sectionsQuery.isFetchingNextPage}
        onLoadMore={sectionsQuery.fetchNextPage}
      />
    </div>
  );
}
