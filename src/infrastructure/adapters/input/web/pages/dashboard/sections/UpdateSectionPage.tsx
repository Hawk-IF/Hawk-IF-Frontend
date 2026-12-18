import { SectionForm } from "@web/features/sections/components/SectionForm";
import { type SectionsFormOutput } from "@web/features/sections/schemas/SectionsSchema";
import { useNavigate } from "react-router";

const UpdateSectionPage = () => {
  const navigate = useNavigate();

  const handleUpdateSection = async (data: SectionsFormOutput) => {
    console.log(data);
  };

  return (
    <SectionForm
      title="Informações da Bloco"
      description="Dados básicos da bloco que será atualizado."
      submitLabel="Atualizar bloco"
      cancelLabel="Cancelar"
      onSubmit={handleUpdateSection}
      onCancel={() => navigate(-1)}
    />
  );
};

export default UpdateSectionPage;
