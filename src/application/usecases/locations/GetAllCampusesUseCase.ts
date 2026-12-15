import { type IGetAllCampusesUseCase } from "@/src/application/ports/input/locations/ICampusUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type ICampusRepository } from "@/src/application/ports/output/locations/ICampusRepositories";

// Entities
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Institution from "@/src/domain/entities/locations/InstitutionEntity";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

class GetAllCampusesUseCase implements IGetAllCampusesUseCase {
  constructor(private readonly CampusRepository: ICampusRepository) {}

  async execute(
    params?: PaginationParams,
    institution_id?: string,
  ): Promise<PaginatedResult<{ campus: Campus; institution: Institution }>> {
    if (!institution_id) {
      return await this.CampusRepository.findAll(params);
    }
    const validInstitutions = Institution.reconstruct(new UUID(institution_id));

    return await this.CampusRepository.findAll(params, validInstitutions);
  }
}

export default GetAllCampusesUseCase;
