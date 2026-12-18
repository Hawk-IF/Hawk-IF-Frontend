import { zodResolver } from "@hookform/resolvers/zod";
import { FormLayout } from "@web/shared/components/FormLayout/FormLayout";
import { RoomFieldsForm } from "./RoomFieldsForm";
import { useQueryClient } from "@tanstack/react-query";
import { useSectionsInfinite } from "@web/shared/hooks/useSectionsInfinite";
import { useFloorsInfinite } from "@web/shared/hooks/useFloorsInfinite";
import {
  DoorOpen,
  Building,
  Layers,
  Hash,
  Users,
  Tag,
  Activity,
  FileText,
  PenLine,
} from "lucide-react";

import {
  RoomsFormSchema,
  type RoomsFormInput,
  type RoomsFormOutput,
} from "../schemas/RoomsSchema";
import { RoomsStatusEnumMapper } from "@web/shared/utils/mappers/RoomsStatusEnumMapper";
import { RoomsTypesEnumMapper } from "@web/shared/utils/mappers/RoomsTypesEnumMapper";

type RoomFormProps = {
  title: string;
  description?: string;

  defaultValues?: Partial<RoomsFormInput>;

  onSubmit: (data: RoomsFormOutput) => Promise<void> | void;
  onCancel?: () => void;

  submitLabel?: string;
  cancelLabel?: string;
};

export function RoomForm({
  title,
  description,
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
}: RoomFormProps) {
  const initialValues: RoomsFormInput = {
    name: "",
    description: null,
    section_id: "",
    floor_id: "",
    number: "",
    status: "",
    type: "",
    capacity: null,
    ...defaultValues,
  };

  const queryClient = useQueryClient();

  const sections = queryClient.getQueriesData<
    ReturnType<typeof useSectionsInfinite>["data"]
  >({
    queryKey: ["sections"],
  });

  const floors = queryClient.getQueriesData<
    ReturnType<typeof useFloorsInfinite>["data"]
  >({
    queryKey: ["floors"],
  });

  return (
    <FormLayout
      icon={DoorOpen}
      title={title}
      description={description}
      defaultValues={initialValues}
      resolver={zodResolver(RoomsFormSchema)}
      onSubmit={onSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      cancelLabel={cancelLabel}
      summary={{
        title: "Resumo da Sala",
        description: "Confira as informações antes de salvar.",
        items: (values) => {
          const sectionName = sections
            .flatMap(([, data]) => data?.pages ?? [])
            .flatMap((page) => page.data)
            .find(({ section }) => section.id?.value === values.section_id)
            ?.section.name;

          const floorName = floors
            .flatMap(([, data]) => data?.pages ?? [])
            .flatMap((page) => page.data)
            .find(({ floor }) => floor.id?.value === values.floor_id)
            ?.floor.number;

          return [
            {
              label: "Nome",
              value: values.name || "Não informado",
              icon: PenLine,
            },
            {
              label: "Bloco",
              value: sectionName || "Não selecionado",
              icon: Building,
            },
            {
              label: "Andar",
              value: floorName || "Não selecionado",
              icon: Layers,
            },
            {
              label: "Número",
              value: values.number || "Não informado",
              icon: Hash,
            },
            {
              label: "Capacidade",
              value: values.capacity || "Não informada",
              icon: Users,
            },
            {
              label: "Tipo",
              value:
                (values.type && RoomsTypesEnumMapper.map(values.type)) ||
                "Não selecionado",
              icon: Tag,
            },
            {
              label: "Status",
              value:
                (values.status && RoomsStatusEnumMapper.map(values.status)) ||
                "Não selecionado",
              icon: Activity,
            },
            {
              label: "Descrição",
              value: values.description || "Sem descrição",
              icon: FileText,
            },
          ];
        },
      }}
    >
      {() => <RoomFieldsForm />}
    </FormLayout>
  );
}
