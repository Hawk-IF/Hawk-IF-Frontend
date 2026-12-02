// Entities
import Device from "@domain/entities/devices/DeviceEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IDeviceRepository {
  findAll(params?: PaginationParams): Promise<PaginatedResult<Device>>;
  findById(id: UUID): Promise<Device | null>;
  save(device: Device): Promise<Device>;
  update(device: Device): Promise<Device>;
  delete(id: UUID): Promise<void>;
}
