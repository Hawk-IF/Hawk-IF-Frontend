// Entities
import type Floor from "@/src/domain/entities/locations/FloorEntity";
import type Section from "@/src/domain/entities/locations/SectionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IFloorRepository {
  findAll(
    params?: PaginationParams & {
      name?: string;
      sections?: Section[];
    },
  ): Promise<PaginatedResult<{ floor: Floor; section: Section }>>;
  findById(id: UUID): Promise<{ floor: Floor; section: Section } | null>;
  save(floor: Floor): Promise<{ floor: Floor; section: Section }>;
  update(floor: Floor): Promise<{ floor: Floor; section: Section }>;
  delete(id: UUID): Promise<void>;
}
