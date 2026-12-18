import { SectionForm } from "@web/features/sections/components/SectionForm";
import { type SectionsFormOutput } from "@web/features/sections/schemas/SectionsSchema";
import { useNavigate } from "react-router";

const CreateSectionPage = () => {
  const navigate = useNavigate();

  const handleCreateSection = async (data: SectionsFormOutput) => {
    console.log(data);
  };

  return (
    <SectionForm
      title="Informações da Bloco"
      description="Dados básicos da bloco que será cadastrado."
      submitLabel="Cadastrar bloco"
      cancelLabel="Cancelar"
      onSubmit={handleCreateSection}
      onCancel={() => navigate(-1)}
    />
  );
};

export default CreateSectionPage;
