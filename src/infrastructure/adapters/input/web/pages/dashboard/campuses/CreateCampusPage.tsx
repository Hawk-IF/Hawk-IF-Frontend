import { CampusForm } from "@web/features/campuses/components/CampusForm";
import { type CampusesFormOutput } from "@web/features/campuses/schemas/CampusesSchema";
import { useNavigate } from "react-router";

const CreateCampusPage = () => {
  const navigate = useNavigate();

  const handleCreateCampus = async (data: CampusesFormOutput) => {
    console.log(data);
  };

  return (
    <CampusForm
      title="Informações do Campus"
      description="Dados básicos do campus que será cadastrado."
      submitLabel="Cadastrar campus"
      cancelLabel="Cancelar"
      onSubmit={handleCreateCampus}
      onCancel={() => navigate(-1)}
    />
  );
};

export default CreateCampusPage;
