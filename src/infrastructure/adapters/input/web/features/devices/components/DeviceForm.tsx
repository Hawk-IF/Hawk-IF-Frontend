import { zodResolver } from "@hookform/resolvers/zod";
import { FormLayout } from "@web/shared/components/FormLayout/FormLayout";
import { DeviceFieldsForm } from "./DeviceFieldsForm";
import { useQueryClient } from "@tanstack/react-query";
import { useRoomsInfinite } from "@web/shared/hooks/useRoomsInfinite";
import { DevicesTypesEnumMapper } from "@web/shared/utils/mappers/DevicesTypesEnumMapper";
import { DoorOpen, Globe, VenetianMask, PenLine, Cctv } from "lucide-react";

import {
  DevicesFormSchema,
  type DevicesFormInput,
  type DevicesFormOutput,
} from "../schemas/DevicesSchema";

type DeviceFormProps = {
  title: string;
  description?: string;

  defaultValues?: Partial<DevicesFormInput>;

  onSubmit: (data: DevicesFormOutput) => Promise<void> | void;
  onCancel?: () => void;

  submitLabel?: string;
  cancelLabel?: string;
};

export function DeviceForm({
  title,
  description,
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
}: DeviceFormProps) {
  const initialValues: DevicesFormInput = {
    name: "",
    type: "",
    room_id: null,
    ip: "",
    mask: "",
    ...defaultValues,
  };

  const queryClient = useQueryClient();

  const rooms = queryClient.getQueriesData<
    ReturnType<typeof useRoomsInfinite>["data"]
  >({
    queryKey: ["rooms"],
  });

  return (
    <FormLayout
      icon={DoorOpen}
      title={title}
      description={description}
      defaultValues={initialValues}
      resolver={zodResolver(DevicesFormSchema)}
      onSubmit={onSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      cancelLabel={cancelLabel}
      summary={{
        title: "Resumo do Dispositivo",
        description: "Confira as informações antes de salvar.",
        items: (values) => {
          const roomName = rooms
            .flatMap(([, data]) => data?.pages ?? [])
            .flatMap((page) => page.data)
            .find(({ room }) => room.id?.value === values.room_id)?.room.name;

          return [
            {
              label: "Nome",
              value: values.name || "Não informado",
              icon: PenLine,
            },
            {
              label: "Tipo",
              value:
                (values.type && DevicesTypesEnumMapper.map(values.type)) ||
                "Não selecionado",
              icon: Cctv,
            },
            {
              label: "Sala",
              value: roomName || "Não selecionado",
              icon: DoorOpen,
            },
            {
              label: "IP",
              value: values.ip || "Não informado",
              icon: Globe,
            },
            {
              label: "Máscara",
              value: values.mask || "Não informada",
              icon: VenetianMask,
            },
          ];
        },
      }}
    >
      {() => <DeviceFieldsForm />}
    </FormLayout>
  );
}
