import { useMemo } from "react";
import { RoomForm } from "@web/features/rooms/components/RoomForm";
import { type RoomsFormOutput } from "@web/features/rooms/schemas/RoomsSchema";
import { useNavigate, useParams } from "react-router";
import { CircleAlert, LoaderCircle } from "lucide-react";

import { useMonitor } from "@web/shared/hooks/useMonitor";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

const UpdateRoomPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const handleUpdateRoom = async (data: RoomsFormOutput) => {
    console.log(data);
  };

  const params = useMemo(() => [id] as const, [id]);

  const { data, error } = useMonitor(
    useCaseDependencies.monitorRoomById,
    params,
  );

  if (!data) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
        <div
          className={`mb-5 flex size-16 items-center justify-center rounded-2xl ${
            error ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {error ? (
            <CircleAlert size={32} strokeWidth={1.7} />
          ) : (
            <LoaderCircle
              size={32}
              strokeWidth={1.7}
              className="animate-spin"
            />
          )}
        </div>

        <h2 className="text-base font-semibold text-slate-900">
          {error
            ? "Não foi possível carregar a sala"
            : "Carregando informações"}
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
          {error
            ? "Ocorreu um problema ao buscar os dados desta sala. Tente novamente em instantes."
            : "Estamos buscando as informações da sala e preparando os detalhes para você."}
        </p>
      </div>
    );
  }

  return (
    <RoomForm
      title="Informações da Sala"
      description="Dados básicos da sala que será atualizada."
      submitLabel="Atualizar sala"
      cancelLabel="Cancelar"
      onSubmit={handleUpdateRoom}
      onCancel={() => navigate(-1)}
      defaultValues={{
        name: data.room.name,
        description: data.room.description,
        section_id: data.section.id?.value,
        floor_id: data.floor.id?.value,
        number: String(data.room.number),
        status: data.room.status,
        type: data.room.type,
        capacity: String(data.room.capacity),
      }}
    />
  );
};

export default UpdateRoomPage;
