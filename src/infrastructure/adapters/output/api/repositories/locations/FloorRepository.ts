import { type AxiosResponse } from "axios";
import { type IFloorRepository } from "@application/ports/output/locations/IFloorRepositories";
import { BaseRepository } from "../BaseRepository";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";
import UUID from "@/src/domain/valueObjects/UUID";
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

type FloorPayload = {
  number?: number;
  section_id?: string;
};

class FloorRepository extends BaseRepository implements IFloorRepository {
  async findAll(
    params?: PaginationParams & {
      search?: string;
      sections?: Section[];
    },
  ): Promise<PaginatedResult<{ floor: Floor; section: Section }>> {
    const { limit, offset, sections } = params ?? {};

    return this.handlePaginatedRequest(
      async ({ offset, limit }) => {
        const { data } = await this.api.get<PaginatedResult<FloorResponse>>(
          "/organization/floors",
          {
            params: {
              offset,
              limit,
              ...listToParamsDict(
                sections?.flatMap((element) =>
                  element?.id?.value ? [element.id.value] : [],
                ),
                "sections",
              ),
            },
          },
        );

        return {
          total: data.total,
          data: data.data.map((element) => {
            return {
              floor: Floor.reconstruct(
                new UUID(element.id),
                element.number,
                new UUID(element.section.id),
              ),
              section: Section.reconstruct(
                new UUID(element.section.id),
                element.section.name,
              ),
            };
          }),
        };
      },
      { limit, offset },
    );
  }

  async findById(id: UUID): Promise<{ floor: Floor; section: Section } | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<FloorResponse>(
        `/organization/floors/${id.value}`,
      );

      return {
        floor: Floor.reconstruct(
          new UUID(data.id),
          data.number,
          new UUID(data.section.id),
        ),
        section: Section.reconstruct(
          new UUID(data.section.id),
          data.section.name,
        ),
      };
    });
  }

  async save(floor: Floor): Promise<{ floor: Floor; section: Section }> {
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

      return {
        floor: Floor.reconstruct(
          new UUID(data.id),
          data.number,
          new UUID(data.section.id),
        ),
        section: Section.reconstruct(
          new UUID(data.section.id),
          data.section.name,
        ),
      };
    });
  }

  async update(floor: Floor): Promise<{ floor: Floor; section: Section }> {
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

      return {
        floor: Floor.reconstruct(
          new UUID(data.id),
          data.number,
          new UUID(data.section.id),
        ),
        section: Section.reconstruct(
          new UUID(data.section.id),
          data.section.name,
        ),
      };
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/floors/${id.value}`);
    });
  }
}

export default FloorRepository;
