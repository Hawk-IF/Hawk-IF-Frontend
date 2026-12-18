import { type IGetAllDevicesUseCase } from "@/src/application/ports/input/devices/IDeviceUseCases";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

// Repositories
import { type IDeviceRepository } from "@/src/application/ports/output/devices/IDeviceRepositories";

// Entities
import Device from "@domain/entities/devices/DeviceEntity";
import Room from "@/src/domain/entities/locations/RoomEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";

// Value objects
import UUID from "@/src/domain/valueObjects/UUID";

class GetAllDevicesUseCase implements IGetAllDevicesUseCase {
  constructor(private readonly DeviceRepository: IDeviceRepository) {}

  async execute(
    params?: PaginationParams & {
      search?: string;
      rooms_id?: string[];
    },
  ): Promise<
    PaginatedResult<{ device: Device; room: Room | null; campus: Campus }>
  > {
    const { limit, offset, search, rooms_id } = params ?? {};

    const name =
      typeof search === "string" && search.trim() ? search.trim() : undefined;

    const rooms = rooms_id?.map((item) => Room.reconstruct(new UUID(item)));

    return await this.DeviceRepository.findAll({ limit, offset, name, rooms });
  }
}

export default GetAllDevicesUseCase;
