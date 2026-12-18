import { useMemo } from "react";
import { useFormContext } from "react-hook-form";

import { DoorOpen, Cctv } from "lucide-react";

import type { DevicesFormInput } from "../schemas/DevicesSchema";

import { useRoomsInfinite } from "@web/shared/hooks/useRoomsInfinite";

import FormField from "@web/shared/components/Form/FormField";
import FormSelect from "@web/shared/components/Form/FormSelect";

import { DevicesTypes } from "@domain/entities/enums/DevicesTypes";
import { DevicesTypesEnumMapper } from "@web/shared/utils/mappers/DevicesTypesEnumMapper";

export function DeviceFieldsForm() {
  const { control } = useFormContext<DevicesFormInput>();

  const roomsQuery = useRoomsInfinite();

  const roomsOptions = useMemo(
    () =>
      roomsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap(({ room }) => {
          const value = room.id?.value;

          if (!value || !room.name) return [];

          return [{ label: room.name, value }];
        }),
      ) ?? [],
    [roomsQuery.data],
  );

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
      <FormField
        control={control}
        name="name"
        label="Nome"
        placeholder="Ex: Projetor"
      />

      <FormSelect
        control={control}
        name="type"
        label="Tipo"
        placeholder="Selecione o tipo"
        icon={Cctv}
        options={Object.values(DevicesTypes).map((type) => ({
          label: DevicesTypesEnumMapper.map(type)!,
          value: type,
        }))}
      />

      <FormSelect
        control={control}
        name="room_id"
        label="Sala"
        placeholder="Selecione a Sala"
        icon={DoorOpen}
        options={roomsOptions}
        hasNextPage={roomsQuery.hasNextPage}
        isFetchingNextPage={roomsQuery.isFetchingNextPage}
        onLoadMore={roomsQuery.fetchNextPage}
      />

      <FormField
        control={control}
        name="ip"
        label="Endereço IP"
        placeholder="Ex: 192.168.0.1"
      />

      <FormField
        control={control}
        name="mask"
        label="Máscara"
        placeholder="Ex: 255.255.255.0"
      />
    </div>
  );
}
