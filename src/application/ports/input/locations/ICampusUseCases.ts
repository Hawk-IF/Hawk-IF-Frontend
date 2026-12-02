// Entities
import Campus from "@domain/entities/locations/CampusEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

export interface IGetAllCampusesUseCase {
  execute(
    params?: PaginationParams,
    institution_id?: string,
  ): Promise<PaginatedResult<Campus>>;
}
