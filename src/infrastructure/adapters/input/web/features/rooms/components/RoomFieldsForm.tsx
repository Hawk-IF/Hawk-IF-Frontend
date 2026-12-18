import { useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { Building2, Layers3, DoorOpen, Activity } from "lucide-react";

import type { RoomsFormInput } from "../schemas/RoomsSchema";

import { useSectionsInfinite } from "@web/shared/hooks/useSectionsInfinite";
import { useFloorsInfinite } from "@web/shared/hooks/useFloorsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormSelect from "@web/shared/components/Form/FormSelect";
import FormTextarea from "@web/shared/components/Form/FormTextarea";

import { RoomsStatus } from "@domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@domain/entities/enums/RoomsTypes";
import { FormSelector } from "@web/shared/components/Form/FormSelector";

import { RoomsTypesEnumMapper } from "@web/shared/utils/mappers/RoomsTypesEnumMapper";

const statusOptions = [
  {
    label: "Livre",
    value: RoomsStatus.FREE,
    description: "Sala disponível para utilização.",
    className: "border-emerald-200 bg-emerald-50 w-full ring-emerald-700/70",
    dotClassName: "bg-emerald-500",
    labelClassName: "text-emerald-900",
  },
  {
    label: "Ocupada",
    value: RoomsStatus.USED,
    description: "Sala em utilização no momento.",
    className: "border-amber-200 bg-amber-50 w-full ring-amber-700/70",
    dotClassName: "bg-amber-500",
    labelClassName: "text-amber-900",
  },
  {
    label: "Inacessível",
    value: RoomsStatus.INACCESSIBLE,
    description: "Sala indisponível para utilização.",
    className: "border-red-200 bg-red-50 w-full ring-red-700/70",
    dotClassName: "bg-red-500",
    labelClassName: "text-red-900",
  },
];

export function RoomFieldsForm() {
  const { control, setValue, formState } = useFormContext<RoomsFormInput>();

  const selectedSection = useWatch({
    control,
    name: "section_id",
    defaultValue: "",
  });

  const sectionsQuery = useSectionsInfinite();

  const floorsQuery = useFloorsInfinite({
    sections_id: selectedSection ? [selectedSection] : [],
  });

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

  const floorsOptions = useMemo(
    () =>
      floorsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap(({ floor }) => {
          const value = floor.id?.value;

          if (!value || floor.number == null) return [];

          return [
            {
              label: `${floor.number}`,
              value,
            },
          ];
        }),
      ) ?? [],
    [floorsQuery.data],
  );

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-8">
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
        <FormField
          control={control}
          name="name"
          label="Nome"
          placeholder="Ex: Sala 101"
        />
        <FormSelect
          control={control}
          name="type"
          label="Tipo"
          placeholder="Selecione o tipo"
          icon={DoorOpen}
          options={Object.values(RoomsTypes).map((status) => ({
            label: RoomsTypesEnumMapper.map(status)!,
            value: status,
          }))}
        />
        <FormSelect
          control={control}
          name="section_id"
          label="Bloco"
          placeholder="Selecione o bloco"
          icon={Building2}
          options={sectionsOptions}
          hasNextPage={sectionsQuery.hasNextPage}
          onValueChange={() => {
            setValue("floor_id", "", {
              shouldValidate: formState.isSubmitted,
            });
          }}
          isFetchingNextPage={sectionsQuery.isFetchingNextPage}
          onLoadMore={sectionsQuery.fetchNextPage}
        />
        <FormSelect
          control={control}
          name="floor_id"
          label="Andar"
          placeholder="Selecione o andar"
          icon={Layers3}
          disabled={!selectedSection || floorsQuery.isLoading}
          options={selectedSection ? floorsOptions : []}
          hasNextPage={floorsQuery.hasNextPage}
          isFetchingNextPage={floorsQuery.isFetchingNextPage}
          onLoadMore={floorsQuery.fetchNextPage}
        />
        <FormField
          control={control}
          name="capacity"
          type="number"
          label="Capacidade de pessoas"
          placeholder="Ex: 30"
          min={0}
        />
        <FormField
          control={control}
          name="number"
          type="number"
          label="Número"
          placeholder="Ex: 101"
          min={1}
        />
      </div>

      <FormTextarea
        control={control}
        name="description"
        label="Descrição"
        placeholder="Adicione uma descrição sobre a sala..."
      />

      <FormSelector
        control={control}
        name="status"
        title="Status"
        description="Selecione a disponibilidade da sala."
        icon={Activity}
        options={statusOptions}
      />
    </div>
  );
}
