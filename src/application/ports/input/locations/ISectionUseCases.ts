// Entities
import type Section from "@/src/domain/entities/locations/SectionEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

export interface IGetAllSectionsUseCase {
  execute(
    params?: PaginationParams & {
      search?: string;
      campuses_id?: string[];
    },
  ): Promise<PaginatedResult<{ section: Section; campus: Campus }>>;
}
