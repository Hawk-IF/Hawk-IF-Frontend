// Entities
import Institution from "@domain/entities/locations/InstitutionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IInstitutionRepository {
  findAll(params?: PaginationParams): Promise<PaginatedResult<Institution>>;
  findById(id: UUID): Promise<Institution | null>;
  save(institution: Institution): Promise<Institution>;
  update(institution: Institution): Promise<Institution>;
  delete(id: UUID): Promise<void>;
}
