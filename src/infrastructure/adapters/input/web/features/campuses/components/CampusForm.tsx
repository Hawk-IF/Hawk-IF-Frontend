import { zodResolver } from "@hookform/resolvers/zod";
import { FormLayout } from "@web/shared/components/FormLayout/FormLayout";
import { CampusFieldsForm } from "./CampusFieldsForm";
import { useInstitutionsInfinite } from "@web/shared/hooks/useInstitutionsInfinite";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, Landmark, Shield, PenLine } from "lucide-react";

import {
  CampusesFormSchema,
  type CampusesFormInput,
  type CampusesFormOutput,
} from "../schemas/CampusesSchema";

type CampusFormProps = {
  title: string;
  description?: string;

  defaultValues?: Partial<CampusesFormInput>;

  onSubmit: (data: CampusesFormOutput) => Promise<void> | void;
  onCancel?: () => void;

  submitLabel?: string;
  cancelLabel?: string;
};

export function CampusForm({
  title,
  description,
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
}: CampusFormProps) {
  const initialValues: CampusesFormInput = {
    name: "",
    acronym: "",
    institution_id: "",
    ...defaultValues,
  };

  const queryClient = useQueryClient();

  const institutions = queryClient.getQueriesData<
    ReturnType<typeof useInstitutionsInfinite>["data"]
  >({
    queryKey: ["institutions"],
  });

  return (
    <FormLayout
      icon={Building2}
      title={title}
      description={description}
      defaultValues={initialValues}
      resolver={zodResolver(CampusesFormSchema)}
      onSubmit={onSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      cancelLabel={cancelLabel}
      summary={{
        title: "Resumo do Campus",
        description: "Confira as informações antes de salvar.",
        items: (values) => {
          const institutionName = institutions
            .flatMap(([, data]) => data?.pages ?? [])
            .flatMap((page) => page.data)
            .find(
              (institution) => institution.id?.value === values.institution_id,
            )?.name;

          return [
            {
              label: "Nome",
              value: values.name || "Não informado",
              icon: PenLine,
            },
            {
              label: "Acrônimo",
              value: values.acronym || "Não selecionado",
              icon: Shield,
            },
            {
              label: "Instituição",
              value: institutionName || "Não selecionado",
              icon: Landmark,
            },
          ];
        },
      }}
    >
      {() => <CampusFieldsForm />}
    </FormLayout>
  );
}
