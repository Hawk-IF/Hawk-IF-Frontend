import { zodResolver } from "@hookform/resolvers/zod";
import { FormLayout } from "@web/shared/components/FormLayout/FormLayout";
import { FloorFieldsForm } from "./FloorFieldsForm";
import { useSectionsInfinite } from "@web/shared/hooks/useSectionsInfinite";
import { useQueryClient } from "@tanstack/react-query";
import { Layers3, Building, PenLine } from "lucide-react";

import {
  FloorsFormSchema,
  type FloorsFormInput,
  type FloorsFormOutput,
} from "../schemas/FloorsSchema";

type FloorFormProps = {
  title: string;
  description?: string;

  defaultValues?: Partial<FloorsFormInput>;

  onSubmit: (data: FloorsFormOutput) => Promise<void> | void;
  onCancel?: () => void;

  submitLabel?: string;
  cancelLabel?: string;
};

export function FloorForm({
  title,
  description,
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
}: FloorFormProps) {
  const initialValues: FloorsFormInput = {
    number: "",
    section_id: "",
    ...defaultValues,
  };

  const queryClient = useQueryClient();

  const sections = queryClient.getQueriesData<
    ReturnType<typeof useSectionsInfinite>["data"]
  >({
    queryKey: ["sections"],
  });

  return (
    <FormLayout
      icon={Layers3}
      title={title}
      description={description}
      defaultValues={initialValues}
      resolver={zodResolver(FloorsFormSchema)}
      onSubmit={onSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      cancelLabel={cancelLabel}
      summary={{
        title: "Resumo do Andar",
        description: "Confira as informações antes de salvar.",
        items: (values) => {
          const sectionName = sections
            .flatMap(([, data]) => data?.pages ?? [])
            .flatMap((page) => page.data)
            .find(({ section }) => section.id?.value === values.section_id)
            ?.section.name;

          return [
            {
              label: "Número da sala",
              value: values.number || "Não informado",
              icon: PenLine,
            },
            {
              label: "Bloco",
              value: sectionName || "Não selecionado",
              icon: Building,
            },
          ];
        },
      }}
    >
      {() => <FloorFieldsForm />}
    </FormLayout>
  );
}
