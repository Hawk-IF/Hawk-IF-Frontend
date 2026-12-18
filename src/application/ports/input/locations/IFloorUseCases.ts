// Entities
import type Floor from "@/src/domain/entities/locations/FloorEntity";
import type Section from "@/src/domain/entities/locations/SectionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

export interface IGetAllFloorsUseCase {
  execute(
    params?: PaginationParams & {
      search?: string;
      sections_id?: string[];
    },
  ): Promise<PaginatedResult<{ floor: Floor; section: Section }>>;
}
