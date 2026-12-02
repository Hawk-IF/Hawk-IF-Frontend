import { type AxiosResponse } from "axios";
import { type IFloorRepository } from "@application/ports/output/locations/IFloorRepositories";
import { BaseRepository } from "../BaseRepository";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

type FloorResponse = {
  id: string;
  number: number;
  section_id: string;
};

type FloorPayload = {
  number?: number;
  section_id?: string;
};

class FloorRepository extends BaseRepository implements IFloorRepository {
  async findAll(
    paginationParams?: PaginationParams,
  ): Promise<PaginatedResult<Floor>> {
    return this.handlePaginatedRequest(async ({ offset, limit }) => {
      const { data } = await this.api.get<PaginatedResult<FloorResponse>>(
        "/organization/floors",
        {
          params: { offset, limit },
        },
      );

      return {
        total: data.total,
        data: data.data.map((element) =>
          Floor.reconstruct(
            new UUID(element.id),
            element.number,
            new UUID(element.section_id),
          ),
        ),
      };
    }, paginationParams);
  }

  async findById(id: UUID): Promise<Floor | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<FloorResponse>(
        `/organization/floors/${id.value}`,
      );

      return Floor.reconstruct(
        new UUID(data.id),
        data.number,
        new UUID(data.section_id),
      );
    });
  }

  async save(floor: Floor): Promise<Floor> {
    return this.handleRequest(async () => {
      const payload: FloorPayload = {
        number: floor.number,
        section_id: floor.section_id?.value,
      };

      const { data } = await this.api.post<
        FloorResponse,
        AxiosResponse<FloorResponse>,
        FloorPayload
      >("/organization/floors", payload);

      return Floor.reconstruct(
        new UUID(data.id),
        data.number,
        new UUID(data.section_id),
      );
    });
  }

  async update(floor: Floor): Promise<Floor> {
    return this.handleRequest(async () => {
      const payload: FloorPayload = {
        number: floor.number,
        section_id: floor.section_id?.value,
      };

      const { data } = await this.api.patch<
        FloorResponse,
        AxiosResponse<FloorResponse>,
        FloorPayload
      >(`/organization/floors/${floor.id?.value}`, payload);

      return Floor.reconstruct(
        new UUID(data.id),
        data.number,
        new UUID(data.section_id),
      );
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/floors/${id.value}`);
    });
  }
}

export default FloorRepository;
