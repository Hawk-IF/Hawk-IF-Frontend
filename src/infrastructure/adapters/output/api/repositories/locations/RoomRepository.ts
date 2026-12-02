import { type AxiosResponse } from "axios";
import { type IRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import { BaseRepository } from "../BaseRepository";
import Room from "@/src/domain/entities/locations/RoomEntity";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@/src/domain/entities/enums/RoomsTypes";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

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

type RoomPayload = {
  name?: string;
  description?: string | null;
  floor_id?: string;
  number?: number;
  status?: RoomsStatus;
  type?: RoomsTypes;
  capacity?: number | null;
};

class RoomRepository extends BaseRepository implements IRoomRepository {
  async findAll(
    paginationParams?: PaginationParams,
  ): Promise<PaginatedResult<{ room: Room; floor: Floor; section: Section }>> {
    return this.handlePaginatedRequest(async ({ offset, limit }) => {
      const { data } = await this.api.get<PaginatedResult<RoomResponse>>(
        "/organization/rooms",
        {
          params: { offset, limit },
        },
      );

      return {
        total: data.total,
        data: data.data.map((element) => {
          return {
            room: Room.reconstruct(
              new UUID(element.id),
              element.name,
              element.description,
              new UUID(element.floor.id),
              element.number,
              element.status,
              element.type,
              element.capacity,
            ),
            floor: Floor.reconstruct(
              new UUID(element.floor.id),
              element.floor.number,
              new UUID(element.floor.section.id),
            ),
            section: Section.reconstruct(
              new UUID(element.floor.section.id),
              element.floor.section.name,
            ),
          };
        }),
      };
    }, paginationParams);
  }

  async findById(
    id: UUID,
  ): Promise<{ room: Room; floor: Floor; section: Section } | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<RoomResponse>(
        `/organization/rooms/${id.value}`,
      );

      return {
        room: Room.reconstruct(
          new UUID(data.id),
          data.name,
          data.description,
          new UUID(data.floor.id),
          data.number,
          data.status,
          data.type,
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
    });
  }

  async save(
    room: Room,
  ): Promise<{ room: Room; floor: Floor; section: Section }> {
    return this.handleRequest(async () => {
      const payload: RoomPayload = {
        name: room.name,
        description: room.description,
        floor_id: room.floor_id?.value,
        number: room.number,
        status: room.status,
        type: room.type,
        capacity: room.capacity,
      };

      const { data } = await this.api.post<
        RoomResponse,
        AxiosResponse<RoomResponse>,
        RoomPayload
      >("/organization/rooms", payload);

      return {
        room: Room.reconstruct(
          new UUID(data.id),
          data.name,
          data.description,
          new UUID(data.floor.id),
          data.number,
          data.status,
          data.type,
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
    });
  }

  async update(
    room: Room,
  ): Promise<{ room: Room; floor: Floor; section: Section }> {
    return this.handleRequest(async () => {
      const payload: RoomPayload = {
        name: room.name,
        description: room.description,
        floor_id: room.floor_id?.value,
        number: room.number,
        status: room.status,
        type: room.type,
        capacity: room.capacity,
      };

      const { data } = await this.api.patch<
        RoomResponse,
        AxiosResponse<RoomResponse>,
        RoomPayload
      >(`/organization/rooms/${room.id?.value}`, payload);

      return {
        room: Room.reconstruct(
          new UUID(data.id),
          data.name,
          data.description,
          new UUID(data.floor.id),
          data.number,
          data.status,
          data.type,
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
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/rooms/${id.value}`);
    });
  }
}

export default RoomRepository;
