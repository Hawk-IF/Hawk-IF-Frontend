import { useMemo } from "react";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";
import StatusRoomCard from "./StatusRoomCard";
import { useMonitor } from "@web/shared/hooks/useMonitor";
import { DoorOpen, DoorClosed, DoorClosedLocked, Sigma } from "lucide-react";
import ErrorAlert from "@web/shared/components/ErrorAlert";

export default function StatusRoomsOverview() {
  const params = useMemo(() => [] as const, []);

  const { data, error, isConnected } = useMonitor(
    useCaseDependencies.monitorRoomQuantityStatus,
    params,
  );

  const freeRooms = data?.Free ?? 0;
  const usedRooms = data?.Used ?? 0;
  const inaccessibleRooms = data?.Inaccessible ?? 0;
  const totalRooms = freeRooms + usedRooms + inaccessibleRooms;

  return (
    <section className="w-full flex flex-col gap-5">
      {error && (
        <ErrorAlert
          message={error.message}
          title="Não foi possível buscar o estado das salas."
        />
      )}

      <div className="grid 2xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-2 grid-cols-1 lg:gap-10 gap-5 w-full">
        <StatusRoomCard
          label="Salas Livres"
          icon={DoorOpen}
          value={freeRooms}
          isLoading={!isConnected}
          variant="free"
        />
        <StatusRoomCard
          label="Salas Ocupadas"
          icon={DoorClosed}
          value={usedRooms}
          isLoading={!isConnected}
          variant="used"
        />
        <StatusRoomCard
          label="Salas Inacessíveis"
          icon={DoorClosedLocked}
          value={inaccessibleRooms}
          isLoading={!isConnected}
          variant="inaccessible"
        />
        <StatusRoomCard
          label="Total de Salas"
          icon={Sigma}
          value={totalRooms}
          isLoading={!isConnected}
        />
      </div>
    </section>
  );
}
