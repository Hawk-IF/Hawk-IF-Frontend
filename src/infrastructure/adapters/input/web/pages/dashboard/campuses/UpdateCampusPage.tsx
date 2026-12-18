import { CampusForm } from "@web/features/campuses/components/CampusForm";
import { type CampusesFormOutput } from "@web/features/campuses/schemas/CampusesSchema";
import { useNavigate } from "react-router";

const UpdateCampusPage = () => {
  const navigate = useNavigate();

  const handleUpdateCampus = async (data: CampusesFormOutput) => {
    console.log(data);
  };

  return (
    <CampusForm
      title="Informações do Campus"
      description="Dados básicos do campus que será atualizado."
      submitLabel="Atualizar campus"
      cancelLabel="Cancelar"
      onSubmit={handleUpdateCampus}
      onCancel={() => navigate(-1)}
    />
  );
};

export default UpdateCampusPage;
