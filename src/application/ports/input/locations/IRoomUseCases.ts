import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";

export interface IMonitorRoomQuantityStatusUseCase {
  execute(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect;
}
