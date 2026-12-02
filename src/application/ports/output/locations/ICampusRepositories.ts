// Entities
import Campus from "@domain/entities/locations/CampusEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ICampusRepository {
  findAll(
    params?: PaginationParams,
    institution_id?: UUID,
  ): Promise<PaginatedResult<Campus>>;
  findById(id: UUID): Promise<Campus | null>;
  save(campus: Campus): Promise<Campus>;
  update(campus: Campus): Promise<Campus>;
  delete(id: UUID): Promise<void>;
}
