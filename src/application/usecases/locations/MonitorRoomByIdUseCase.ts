import type { ISseRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";
import type { IMonitorRoomByIdUseCase } from "@application/ports/input/locations/IRoomUseCases";

// Entities
import type Room from "@domain/entities/locations/RoomEntity";
import type Floor from "@/src/domain/entities/locations/FloorEntity";
import type Section from "@/src/domain/entities/locations/SectionEntity";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

export default class MonitorRoomByIdUseCase implements IMonitorRoomByIdUseCase {
  constructor(private readonly repository: ISseRoomRepository) {}

  execute(
    callbacks: SseCallbacks<{
      room: Room;
      floor: Floor;
      section: Section;
    } | null>,
    id: string,
  ): SseDisconnect {
    const uuid = new UUID(id);

    return this.repository.findById(callbacks, uuid);
  }
}
