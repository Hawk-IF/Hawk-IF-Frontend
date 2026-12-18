import { type AxiosResponse } from "axios";
import { type IRoomRepository } from "@application/ports/output/locations/IRoomRepositories";
import { BaseRepository } from "../BaseRepository";
import Room from "@/src/domain/entities/locations/RoomEntity";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@/src/domain/entities/enums/RoomsTypes";
import { RoomsStatusEnumMapper } from "@api/mappers/RoomsStatusEnumMapper";
import { RoomsTypesEnumMapper } from "@api/mappers/RoomsTypesEnumMapper";
import listToParamsDict from "@api/utils/listToParamsDict";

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

type PartialRoomResponse = {
  id: string;
  name: string;
  floor: FloorResponse;
  number: number;
  status: RoomsStatus;
  type: RoomsTypes;
  capacity: number | null;
};

type RoomResponse = PartialRoomResponse & {
  description: string | null;
};

type RoomPayload = {
  name?: string;
  description?: string | null;
  floor_id?: string;
  number?: number;
  status?: string;
  type?: string;
  capacity?: number | null;
};

class RoomRepository extends BaseRepository implements IRoomRepository {
  async findAll(
    params?: PaginationParams & {
      name?: string;
      status?: RoomsStatus[];
      floors?: Floor[];
      sections?: Section[];
    },
  ): Promise<PaginatedResult<{ room: Room; floor: Floor; section: Section }>> {
    const { limit, offset, name, floors, sections, status } = params ?? {};

    return this.handlePaginatedRequest(
      async ({ offset, limit }) => {
        const { data } = await this.api.get<
          PaginatedResult<PartialRoomResponse>
        >("/rooms", {
          params: {
            offset,
            limit,
            name: name?.trim() || undefined,
            ...listToParamsDict(
              status?.map((status) => RoomsStatusEnumMapper.reverse(status)!),
              "status",
            ),
            ...listToParamsDict(
              floors?.flatMap((element) =>
                element?.id?.value ? [element.id.value] : [],
              ),
              "floors",
            ),
            ...listToParamsDict(
              sections?.flatMap((element) =>
                element?.id?.value ? [element.id.value] : [],
              ),
              "sections",
            ),
          },
        });

        return {
          total: data.total,
          data: data.data.map((element) => {
            return {
              room: Room.reconstruct(
                new UUID(element.id),
                element.name,
                undefined,
                new UUID(element.floor.id),
                element.number,
                RoomsStatusEnumMapper.map(element.status)!,
                RoomsTypesEnumMapper.map(element.type)!,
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
      },
      { limit, offset },
    );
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
        status: RoomsStatusEnumMapper.reverse(room.status) ?? undefined,
        type: RoomsTypesEnumMapper.reverse(room.type) ?? undefined,
        capacity: room.capacity,
      };

      const { data } = await this.api.post<
        RoomResponse,
        AxiosResponse<RoomResponse>,
        RoomPayload
      >("/rooms", payload);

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
        status: RoomsStatusEnumMapper.reverse(room.status) ?? undefined,
        type: RoomsTypesEnumMapper.reverse(room.type) ?? undefined,
        capacity: room.capacity,
      };

      const { data } = await this.api.patch<
        RoomResponse,
        AxiosResponse<RoomResponse>,
        RoomPayload
      >(`/rooms/${room.id?.value}`, payload);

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
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/rooms/${id.value}`);
    });
  }
}

export default RoomRepository;
