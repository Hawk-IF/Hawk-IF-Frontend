import { useParams } from "react-router";
import { useMemo } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
import RoomHeaderDetail from "@web/features/rooms/components/RoomHeaderDetail";
import RoomInformationDetail from "@web/features/rooms/components/RoomInformationDetail";
import RoomStatusDetail from "@web/features/rooms/components/RoomStatusDetail";
import { useMonitor } from "@web/shared/hooks/useMonitor";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";
import { RoomsTypesEnumMapper } from "@web/shared/utils/mappers/RoomsTypesEnumMapper";

const DetailRoomPage = () => {
  const { id } = useParams<{ id: string }>();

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
    <div className="space-y-8">
      <RoomHeaderDetail roomNumber={data.room.number ?? "-"} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <RoomInformationDetail
          name={data.room.name ?? "-"}
          type={
            (data.room.type && RoomsTypesEnumMapper.map(data.room.type)) ?? "-"
          }
          block={data.section.name ?? "-"}
          campus="-"
          capacity={data.room.capacity ?? 0}
          description={data.room.description ?? "-"}
        />

        <RoomStatusDetail status={data.room.status ?? null} />
      </div>
    </div>
  );
};

export default DetailRoomPage;
