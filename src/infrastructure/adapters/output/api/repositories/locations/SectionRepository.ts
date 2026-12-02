import { type AxiosResponse } from "axios";
import { type ISectionRepository } from "@application/ports/output/locations/ISectionRepositories";
import { BaseRepository } from "../BaseRepository";
import Section from "@/src/domain/entities/locations/SectionEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

type SectionResponse = {
  id: string;
  name: string;
  campus_id: string;
};

type SectionPayload = {
  name?: string;
  campus_id?: string;
};

class SectionRepository extends BaseRepository implements ISectionRepository {
  async findAll(
    paginationParams?: PaginationParams,
  ): Promise<PaginatedResult<Section>> {
    return this.handlePaginatedRequest(async ({ offset, limit }) => {
      const { data } = await this.api.get<PaginatedResult<SectionResponse>>(
        "/organization/sections",
        {
          params: { offset, limit },
        },
      );

      return {
        total: data.total,
        data: data.data.map((element) =>
          Section.reconstruct(
            new UUID(element.id),
            element.name,
            new UUID(element.campus_id),
          ),
        ),
      };
    }, paginationParams);
  }

  async findById(id: UUID): Promise<Section | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<SectionResponse>(
        `/organization/sections/${id.value}`,
      );

      return Section.reconstruct(
        new UUID(data.id),
        data.name,
        new UUID(data.campus_id),
      );
    });
  }

  async save(section: Section): Promise<Section> {
    return this.handleRequest(async () => {
      const payload: SectionPayload = {
        name: section.name,
        campus_id: section.campus_id?.value,
      };

      const { data } = await this.api.post<
        SectionResponse,
        AxiosResponse<SectionResponse>,
        SectionPayload
      >("/organization/sections", payload);

      return Section.reconstruct(
        new UUID(data.id),
        data.name,
        new UUID(data.campus_id),
      );
    });
  }

  async update(section: Section): Promise<Section> {
    return this.handleRequest(async () => {
      const payload: SectionPayload = {
        name: section.name,
        campus_id: section.campus_id?.value,
      };

      const { data } = await this.api.patch<
        SectionResponse,
        AxiosResponse<SectionResponse>,
        SectionPayload
      >(`/organization/sections/${section.id?.value}`, payload);

      return Section.reconstruct(
        new UUID(data.id),
        data.name,
        new UUID(data.campus_id),
      );
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/sections/${id.value}`);
    });
  }
}

export default SectionRepository;
