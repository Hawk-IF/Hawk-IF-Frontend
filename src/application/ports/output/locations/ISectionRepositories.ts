// Entities
import Section from "@domain/entities/locations/SectionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ISectionRepository {
  findAll(params?: PaginationParams): Promise<PaginatedResult<Section>>;
  findById(id: UUID): Promise<Section | null>;
  save(section: Section): Promise<Section>;
  update(section: Section): Promise<Section>;
  delete(id: UUID): Promise<void>;
}
