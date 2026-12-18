// Entities
import Campus from "@domain/entities/locations/CampusEntity";
import Institution from "@domain/entities/locations/InstitutionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ICampusRepository {
  findAll(
    params?: PaginationParams & {
      institution?: Institution;
    },
  ): Promise<PaginatedResult<{ campus: Campus; institution: Institution }>>;
  findById(
    id: UUID,
  ): Promise<{ campus: Campus; institution: Institution } | null>;
  save(campus: Campus): Promise<{ campus: Campus; institution: Institution }>;
  update(campus: Campus): Promise<{ campus: Campus; institution: Institution }>;
  delete(id: UUID): Promise<void>;
}
