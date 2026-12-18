// Entities
import type Section from "@/src/domain/entities/locations/SectionEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ISectionRepository {
  findAll(
    params?: PaginationParams & {
      name?: string;
      campuses?: Campus[];
    },
  ): Promise<PaginatedResult<{ section: Section; campus: Campus }>>;
  findById(id: UUID): Promise<{ section: Section; campus: Campus } | null>;
  save(section: Section): Promise<{ section: Section; campus: Campus }>;
  update(section: Section): Promise<{ section: Section; campus: Campus }>;
  delete(id: UUID): Promise<void>;
}
