import { FloorForm } from "@web/features/floors/components/FloorForm";
import { type FloorsFormOutput } from "@web/features/floors/schemas/FloorsSchema";
import { useNavigate } from "react-router";

const UpdateFloorPage = () => {
  const navigate = useNavigate();

  const handleUpdateFloor = async (data: FloorsFormOutput) => {
    console.log(data);
  };

  return (
    <FloorForm
      title="Informações do Andar"
      description="Dados básicos do andar que será atualizado."
      submitLabel="Atualizar andar"
      cancelLabel="Cancelar"
      onSubmit={handleUpdateFloor}
      onCancel={() => navigate(-1)}
    />
  );
};

export default UpdateFloorPage;
