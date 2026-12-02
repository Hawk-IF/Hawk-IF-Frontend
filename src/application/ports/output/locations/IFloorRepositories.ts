// Entities
import Floor from "@domain/entities/locations/FloorEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IFloorRepository {
  findAll(params?: PaginationParams): Promise<PaginatedResult<Floor>>;
  findById(id: UUID): Promise<Floor | null>;
  save(floor: Floor): Promise<Floor>;
  update(floor: Floor): Promise<Floor>;
  delete(id: UUID): Promise<void>;
}
