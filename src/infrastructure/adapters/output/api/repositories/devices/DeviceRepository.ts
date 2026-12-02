import { type AxiosResponse } from "axios";
import { type IDeviceRepository } from "@application/ports/output/devices/IDeviceRepositories";
import { BaseRepository } from "../BaseRepository";
import Device from "@/src/domain/entities/devices/DeviceEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import type { DevicesTypes } from "@/src/domain/entities/enums/DevicesTypes";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

type DeviceResponse = {
  id: string;
  name: string;
  ip: string;
  mask: string;
  room_id: string | null;
  type: DevicesTypes;
};

type DevicePayload = {
  name?: string;
  ip?: string;
  mask?: string;
  room_id?: string | null;
  type?: DevicesTypes;
};

class DeviceRepository extends BaseRepository implements IDeviceRepository {
  async findAll(
    paginationParams?: PaginationParams,
  ): Promise<PaginatedResult<Device>> {
    return this.handlePaginatedRequest(async ({ offset, limit }) => {
      const { data } = await this.api.get<PaginatedResult<DeviceResponse>>(
        "/devices",
        {
          params: { offset, limit },
        },
      );

      return {
        total: data.total,
        data: data.data.map((element) =>
          Device.reconstruct(
            new UUID(element.id),
            element.name,
            element.ip,
            element.mask,
            element.room_id ? new UUID(element.room_id) : null,
            element.type,
          ),
        ),
      };
    }, paginationParams);
  }

  async findById(id: UUID): Promise<Device | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<DeviceResponse>(
        `/devices/${id.value}`,
      );

      return Device.reconstruct(
        new UUID(data.id),
        data.name,
        data.ip,
        data.mask,
        data.room_id ? new UUID(data.room_id) : null,
        data.type,
      );
    });
  }

  async save(device: Device): Promise<Device> {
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

      return Device.reconstruct(
        new UUID(data.id),
        data.name,
        data.ip,
        data.mask,
        data.room_id ? new UUID(data.room_id) : null,
        data.type,
      );
    });
  }

  async update(device: Device): Promise<Device> {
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

      return Device.reconstruct(
        new UUID(data.id),
        data.name,
        data.ip,
        data.mask,
        data.room_id ? new UUID(data.room_id) : null,
        data.type,
      );
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/devices/${id.value}`);
    });
  }
}

export default DeviceRepository;
