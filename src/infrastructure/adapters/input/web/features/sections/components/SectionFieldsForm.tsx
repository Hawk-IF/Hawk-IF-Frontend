import { useFormContext } from "react-hook-form";

import type { SectionsFormInput } from "../schemas/SectionsSchema";

import FormField from "@web/shared/components/Form/FormField";

export function SectionFieldsForm() {
  const { control } = useFormContext<SectionsFormInput>();

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
      <FormField
        control={control}
        name="name"
        label="Nome"
        placeholder="Ex: Anexo"
      />
    </div>
  );
}
