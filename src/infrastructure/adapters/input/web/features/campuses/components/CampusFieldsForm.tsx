import { useMemo } from "react";
import { useFormContext } from "react-hook-form";

import { Landmark } from "lucide-react";

import type { CampusesFormInput } from "../schemas/CampusesSchema";

import { useInstitutionsInfinite } from "@web/shared/hooks/useInstitutionsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormSelect from "@web/shared/components/Form/FormSelect";

export function CampusFieldsForm() {
  const { control } = useFormContext<CampusesFormInput>();

  const institutionsQuery = useInstitutionsInfinite();

  const institutionsOptions = useMemo(
    () =>
      institutionsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((element) => {
          const value = element.id?.value;

          if (!value || !element.name) return [];

          return [{ label: element.name, value }];
        }),
      ) ?? [],
    [institutionsQuery.data],
  );

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
      <FormField
        control={control}
        name="name"
        label="Nome"
        placeholder="Ex: Campus Pau dos Ferros"
      />

      <FormField
        control={control}
        name="acronym"
        label="Acrônimo"
        placeholder="Ex: PDF"
      />

      <FormSelect
        control={control}
        name="institution_id"
        label="Instituição"
        placeholder="Selecione a instituição"
        icon={Landmark}
        options={institutionsOptions}
        hasNextPage={institutionsQuery.hasNextPage}
        isFetchingNextPage={institutionsQuery.isFetchingNextPage}
        onLoadMore={institutionsQuery.fetchNextPage}
      />
    </div>
  );
}
