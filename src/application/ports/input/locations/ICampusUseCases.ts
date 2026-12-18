// Entities
import Campus from "@domain/entities/locations/CampusEntity";
import Institution from "@domain/entities/locations/InstitutionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

export interface IGetAllCampusesUseCase {
  execute(
    params?: PaginationParams & {
      institution_id?: string;
    },
  ): Promise<PaginatedResult<{ campus: Campus; institution: Institution }>>;
}
