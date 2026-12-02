import { type IGetAllInstitutionsUseCase } from "@/src/application/ports/input/locations/IInstitutionUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type IInstitutionRepository } from "@/src/application/ports/output/locations/IInstitutionRepositories";

// Entities
import type Institution from "@/src/domain/entities/locations/InstitutionEntity";

class GetAllInstitutionsUseCase implements IGetAllInstitutionsUseCase {
  constructor(private readonly InstitutionRepository: IInstitutionRepository) {}

  async execute(
    params?: PaginationParams,
  ): Promise<PaginatedResult<Institution>> {
    return await this.InstitutionRepository.findAll(params);
  }
}

export default GetAllInstitutionsUseCase;
