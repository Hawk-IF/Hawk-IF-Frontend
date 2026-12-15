import { type IGetAllRoomsUseCase } from "@/src/application/ports/input/locations/IRoomUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type IRoomRepository } from "@/src/application/ports/output/locations/IRoomRepositories";

// Entities
import Room from "@domain/entities/locations/RoomEntity";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

// Enums
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";

class GetAllRoomsUseCase implements IGetAllRoomsUseCase {
  constructor(private readonly RoomRepository: IRoomRepository) {}

  async execute(
    params?: PaginationParams,
    search?: string,
    sections_id?: string[],
    floors_id?: string[],
    status?: string[],
  ): Promise<PaginatedResult<{ room: Room; floor: Floor; section: Section }>> {
    const name =
      typeof search === "string" && search.trim() ? search.trim() : undefined;

    const validStatus = status?.filter(
      (item): item is RoomsStatus => item !== null,
    );
    const validSections = sections_id?.map((item) =>
      Section.reconstruct(new UUID(item)),
    );
    const validFloors = floors_id?.map((item) =>
      Floor.reconstruct(new UUID(item)),
    );

    return await this.RoomRepository.findAll(
      params,
      name,
      validStatus,
      validFloors,
      validSections,
    );
  }
}

export default GetAllRoomsUseCase;
