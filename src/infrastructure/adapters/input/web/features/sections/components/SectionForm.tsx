import { zodResolver } from "@hookform/resolvers/zod";
import { FormLayout } from "@web/shared/components/FormLayout/FormLayout";
import { SectionFieldsForm } from "./SectionFieldsForm";
import { useUser } from "@web/shared/contexts/UserContext";
import { DoorOpen, Building, PenLine } from "lucide-react";

import {
  SectionsFormSchema,
  type SectionsFormInput,
  type SectionsFormOutput,
} from "../schemas/SectionsSchema";

type SectionFormProps = {
  title: string;
  description?: string;

  defaultValues?: Partial<SectionsFormInput>;

  onSubmit: (data: SectionsFormOutput) => Promise<void> | void;
  onCancel?: () => void;

  submitLabel?: string;
  cancelLabel?: string;
};

export function SectionForm({
  title,
  description,
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
}: SectionFormProps) {
  const initialValues: SectionsFormInput = {
    name: "",
    campus_id: "",
    ...defaultValues,
  };

  const { campus } = useUser();

  return (
    <FormLayout
      icon={DoorOpen}
      title={title}
      description={description}
      defaultValues={initialValues}
      resolver={zodResolver(SectionsFormSchema)}
      onSubmit={onSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      cancelLabel={cancelLabel}
      summary={{
        title: "Resumo do Bloco",
        description: "Confira as informações antes de salvar.",
        items: (values) => {
          return [
            {
              label: "Nome",
              value: values.name || "Não informado",
              icon: PenLine,
            },
            {
              label: "Campus",
              value: campus?.name || "Não selecionado",
              icon: Building,
            },
          ];
        },
      }}
    >
      {() => <SectionFieldsForm />}
    </FormLayout>
  );
}
