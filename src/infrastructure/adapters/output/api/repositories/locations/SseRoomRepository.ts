import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";
import { type ISseRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import { BaseSseRepository } from "@api/repositories/BaseSseRepository";
import { RoomsStatusEnumMapper } from "@api/mappers/RoomsStatusEnumMapper";
import { RoomsTypesEnumMapper } from "@api/mappers/RoomsTypesEnumMapper";

// Entities
import Room from "@domain/entities/locations/RoomEntity";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";

// Enums
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@/src/domain/entities/enums/RoomsTypes";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

type SectionResponse = {
  id: string;
  name: string;
};

type FloorResponse = {
  id: string;
  number: number;
  section: SectionResponse;
};

type RoomResponse = {
  id: string;
  name: string;
  description: string | null;
  floor: FloorResponse;
  number: number;
  status: RoomsStatus;
  type: RoomsTypes;
  capacity: number | null;
};

type QuantityByStatusRoomResponse = {
  Free: number;
  Used: number;
  Inaccessible: number;
};

class SseRoomRepository
  extends BaseSseRepository
  implements ISseRoomRepository
{
  findById(
    callbacks: SseCallbacks<{
      room: Room;
      floor: Floor;
      section: Section;
    } | null>,
    id: UUID,
  ): SseDisconnect {
    return this.handleConnection(
      `/rooms/${id.value}`,
      callbacks,
      (data: RoomResponse) => {
        return {
          room: Room.reconstruct(
            new UUID(data.id),
            data.name,
            data.description,
            new UUID(data.floor.id),
            data.number,
            RoomsStatusEnumMapper.map(data.status)!,
            RoomsTypesEnumMapper.map(data.type)!,
            data.capacity,
          ),
          floor: Floor.reconstruct(
            new UUID(data.floor.id),
            data.floor.number,
            new UUID(data.floor.section.id),
          ),
          section: Section.reconstruct(
            new UUID(data.floor.section.id),
            data.floor.section.name,
          ),
        };
      },
    );
  }

  quantityByStatus(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect {
    return this.handleConnection(
      "/rooms/status-quantity/",
      callbacks,
      (data: QuantityByStatusRoomResponse) => {
        return {
          Free: data.Free,
          Used: data.Used,
          Inaccessible: data.Inaccessible,
        };
      },
    );
  }
}

export default SseRoomRepository;
