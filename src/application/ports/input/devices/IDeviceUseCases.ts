// Entities
import type Device from "@domain/entities/devices/DeviceEntity";
import type Room from "@/src/domain/entities/locations/RoomEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

export interface IGetAllDevicesUseCase {
  execute(
    params?: PaginationParams & {
      search?: string;
      rooms_id?: string[];
    },
  ): Promise<
    PaginatedResult<{ device: Device; room: Room | null; campus: Campus }>
  >;
}
