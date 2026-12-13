import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";
import { type ISseRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import { BaseSseRepository } from "@api/repositories/BaseSseRepository";

class SseRoomRepository
  extends BaseSseRepository
  implements ISseRoomRepository
{
  quantityByStatus(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect {
    return this.handleConnection("/rooms/status-quantity/", callbacks);
  }
}

export default SseRoomRepository;
