import { type AxiosResponse } from "axios";
import { type IDeviceRepository } from "@application/ports/output/devices/IDeviceRepositories";
import { BaseRepository } from "../BaseRepository";
import Device from "@/src/domain/entities/devices/DeviceEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Room from "@/src/domain/entities/locations/RoomEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import type { DevicesTypes } from "@/src/domain/entities/enums/DevicesTypes";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";
import { DevicesTypesEnumMapper } from "@api/mappers/DevicesTypesEnumMapper";

type RoomResponse = {
  id: string;
  name: string;
  number: number;
};

type CampusResponse = {
  id: string;
  name: string;
  acronym: string;
};

type DeviceResponse = {
  id: string;
  name: string;
  ip: string;
  mask: string;
  type: DevicesTypes;
  room: RoomResponse | null;
  campus: CampusResponse;
};

type DevicePayload = {
  name?: string;
  ip?: string;
  mask?: string;
  type?: DevicesTypes;
  room_id?: string | null;
};

class DeviceRepository extends BaseRepository implements IDeviceRepository {
  async findAll(
    params?: PaginationParams & {
      name?: string;
      rooms?: Room[];
    },
  ): Promise<
    PaginatedResult<{ device: Device; room: Room | null; campus: Campus }>
  > {
    const { limit, offset } = params ?? {};

    return this.handlePaginatedRequest(
      async ({ offset, limit }) => {
        const { data } = await this.api.get<PaginatedResult<DeviceResponse>>(
          "/devices",
          {
            params: { offset, limit },
          },
        );

        return {
          total: data.total,
          data: data.data.map((element) => {
            return {
              device: Device.reconstruct(
                new UUID(element.id),
                element.name,
                element.ip,
                element.mask,
                element.room ? new UUID(element.room.id) : null,
                new UUID(element.campus.id),
                DevicesTypesEnumMapper.map(element.type)!,
              ),
              room: element.room
                ? Room.reconstruct(
                    new UUID(element.room.id),
                    element.name,
                    undefined,
                    undefined,
                    element.room.number,
                  )
                : null,
              campus: Campus.reconstruct(
                new UUID(element.campus.id),
                element.campus.name,
                element.campus.acronym,
              ),
            };
          }),
        };
      },
      { limit, offset },
    );
  }

  async findById(
    id: UUID,
  ): Promise<{ device: Device; room: Room | null; campus: Campus } | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<DeviceResponse>(
        `/devices/${id.value}`,
      );

      return {
        device: Device.reconstruct(
          new UUID(data.id),
          data.name,
          data.ip,
          data.mask,
          data.room ? new UUID(data.room.id) : null,
          new UUID(data.campus.id),
          DevicesTypesEnumMapper.map(data.type)!,
        ),
        room: data.room
          ? Room.reconstruct(
              new UUID(data.room.id),
              data.name,
              undefined,
              undefined,
              data.room.number,
            )
          : null,
        campus: Campus.reconstruct(
          new UUID(data.campus.id),
          data.campus.name,
          data.campus.acronym,
        ),
      };
    });
  }

  async save(
    device: Device,
  ): Promise<{ device: Device; room: Room | null; campus: Campus }> {
    return this.handleRequest(async () => {
      const payload: DevicePayload = {
        name: device.name,
        ip: device.ip,
        mask: device.mask,
        room_id: device.room_id ? device.room_id.toString() : null,
        type: device.type,
      };

      const { data } = await this.api.post<
        DeviceResponse,
        AxiosResponse<DeviceResponse>,
        DevicePayload
      >("/devices", payload);

      return {
        device: Device.reconstruct(
          new UUID(data.id),
          data.name,
          data.ip,
          data.mask,
          data.room ? new UUID(data.room.id) : null,
          new UUID(data.campus.id),
          DevicesTypesEnumMapper.map(data.type)!,
        ),
        room: data.room
          ? Room.reconstruct(
              new UUID(data.room.id),
              data.name,
              undefined,
              undefined,
              data.room.number,
            )
          : null,
        campus: Campus.reconstruct(
          new UUID(data.campus.id),
          data.campus.name,
          data.campus.acronym,
        ),
      };
    });
  }

  async update(
    device: Device,
  ): Promise<{ device: Device; room: Room | null; campus: Campus }> {
    return this.handleRequest(async () => {
      const payload: DevicePayload = {
        name: device.name,
        ip: device.ip,
        mask: device.mask,
        room_id: device.room_id ? device.room_id.toString() : null,
        type: device.type,
      };

      const { data } = await this.api.patch<
        DeviceResponse,
        AxiosResponse<DeviceResponse>,
        DevicePayload
      >(`/devices/${device.id?.value}`, payload);

      return {
        device: Device.reconstruct(
          new UUID(data.id),
          data.name,
          data.ip,
          data.mask,
          data.room ? new UUID(data.room.id) : null,
          new UUID(data.campus.id),
          DevicesTypesEnumMapper.map(data.type)!,
        ),
        room: data.room
          ? Room.reconstruct(
              new UUID(data.room.id),
              data.name,
              undefined,
              undefined,
              data.room.number,
            )
          : null,
        campus: Campus.reconstruct(
          new UUID(data.campus.id),
          data.campus.name,
          data.campus.acronym,
        ),
      };
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/devices/${id.value}`);
    });
  }
}

export default DeviceRepository;
