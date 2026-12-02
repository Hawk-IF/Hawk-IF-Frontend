import { type IGetAllCampusesUseCase } from "@/src/application/ports/input/locations/ICampusUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type ICampusRepository } from "@/src/application/ports/output/locations/ICampusRepositories";

// Entities
import type Campus from "@/src/domain/entities/locations/CampusEntity";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

class GetAllCampusesUseCase implements IGetAllCampusesUseCase {
  constructor(private readonly CampusRepository: ICampusRepository) {}

  async execute(
    params?: PaginationParams,
    institution_id?: string,
  ): Promise<PaginatedResult<Campus>> {
    if (!institution_id) {
      return await this.CampusRepository.findAll(params);
    }

    const institution_UUID = new UUID(institution_id);

    return await this.CampusRepository.findAll(params, institution_UUID);
  }
}

export default GetAllCampusesUseCase;
