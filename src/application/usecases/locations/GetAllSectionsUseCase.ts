import { type IGetAllSectionsUseCase } from "@/src/application/ports/input/locations/ISectionUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type ISectionRepository } from "@/src/application/ports/output/locations/ISectionRepositories";

// Entities
import Section from "@/src/domain/entities/locations/SectionEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";

// Vlaue Objects
import UUID from "@/src/domain/valueObjects/UUID";

class GetAllSectionsUseCase implements IGetAllSectionsUseCase {
  constructor(private readonly SectionRepository: ISectionRepository) {}

  async execute(
    params?: PaginationParams & {
      search?: string;
      campuses_id?: string[];
    },
  ): Promise<PaginatedResult<{ section: Section; campus: Campus }>> {
    const { limit, offset, search, campuses_id } = params ?? {};

    const name =
      typeof search === "string" && search.trim() ? search.trim() : undefined;

    const campuses = campuses_id?.map((item) =>
      Campus.reconstruct(new UUID(item)),
    );

    return await this.SectionRepository.findAll({
      limit,
      offset,
      name,
      campuses,
    });
  }
}

export default GetAllSectionsUseCase;
