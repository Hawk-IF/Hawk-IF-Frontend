// Entities
import InstitutionEntity from "@domain/entities/locations/InstitutionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

export interface IGetAllInstitutionsUseCase {
  execute(
    params?: PaginationParams,
  ): Promise<PaginatedResult<InstitutionEntity>>;
}
