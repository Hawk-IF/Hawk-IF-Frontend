import { FloorForm } from "@web/features/floors/components/FloorForm";
import { type FloorsFormOutput } from "@web/features/floors/schemas/FloorsSchema";
import { useNavigate } from "react-router";

const CreateFloorPage = () => {
  const navigate = useNavigate();

  const handleCreateFloor = async (data: FloorsFormOutput) => {
    console.log(data);
  };

  return (
    <FloorForm
      title="Informações do Andar"
      description="Dados básicos do andar que será cadastrado."
      submitLabel="Cadastrar andar"
      cancelLabel="Cancelar"
      onSubmit={handleCreateFloor}
      onCancel={() => navigate(-1)}
    />
  );
};

export default CreateFloorPage;
