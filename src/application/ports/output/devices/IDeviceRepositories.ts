// Entities
import type Device from "@domain/entities/devices/DeviceEntity";
import type Room from "@/src/domain/entities/locations/RoomEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IDeviceRepository {
  findAll(
    params?: PaginationParams & {
      name?: string;
      rooms?: Room[];
    },
  ): Promise<
    PaginatedResult<{ device: Device; room: Room | null; campus: Campus }>
  >;
  findById(
    id: UUID,
  ): Promise<{ device: Device; room: Room | null; campus: Campus } | null>;
  save(
    device: Device,
  ): Promise<{ device: Device; room: Room | null; campus: Campus }>;
  update(
    device: Device,
  ): Promise<{ device: Device; room: Room | null; campus: Campus }>;
  delete(id: UUID): Promise<void>;
}
