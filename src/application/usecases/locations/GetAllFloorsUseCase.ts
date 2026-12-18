import { type IGetAllFloorsUseCase } from "@/src/application/ports/input/locations/IFloorUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type IFloorRepository } from "@/src/application/ports/output/locations/IFloorRepositories";

// Entities
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

class GetAllFloorsUseCase implements IGetAllFloorsUseCase {
  constructor(private readonly FloorRepository: IFloorRepository) {}

  async execute(
    params?: PaginationParams & {
      search?: string;
      sections_id?: string[];
    },
  ): Promise<PaginatedResult<{ floor: Floor; section: Section }>> {
    const { limit, offset, search, sections_id } = params ?? {};

    const name =
      typeof search === "string" && search.trim() ? search.trim() : undefined;

    const sections = sections_id?.map((item) =>
      Section.reconstruct(new UUID(item)),
    );

    return await this.FloorRepository.findAll({
      limit,
      offset,
      name,
      sections,
    });
  }
}

export default GetAllFloorsUseCase;
