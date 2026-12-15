import type { ISseRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";
import type { IMonitorRoomQuantityStatusUseCase } from "@application/ports/input/locations/IRoomUseCases";

export default class MonitorRoomQuantityStatusUseCase implements IMonitorRoomQuantityStatusUseCase {
  constructor(private readonly repository: ISseRoomRepository) {}

  execute(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect {
    return this.repository.quantityByStatus(callbacks);
  }
}
