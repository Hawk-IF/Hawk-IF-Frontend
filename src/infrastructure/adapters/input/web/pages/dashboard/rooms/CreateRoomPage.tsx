import { RoomForm } from "@web/features/rooms/components/RoomForm";
import { type RoomsFormOutput } from "@web/features/rooms/schemas/RoomsSchema";
import { useNavigate } from "react-router";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

const CreateRoomPage = () => {
  const navigate = useNavigate();

  const handleCreateRoom = async (data: RoomsFormOutput) => {
    await useCaseDependencies.createRoom.execute({
      name: data.name,
      description: data.description,
      floor_id: data.floor_id,
      number: data.number,
      status: data.status,
      type: data.type,
      capacity: data.capacity,
    });
  };

  return (
    <RoomForm
      title="Informações da Sala"
      description="Dados básicos da sala que será cadastrada."
      submitLabel="Cadastrar sala"
      cancelLabel="Cancelar"
      onSubmit={handleCreateRoom}
      onCancel={() => navigate(-1)}
    />
  );
};

export default CreateRoomPage;
