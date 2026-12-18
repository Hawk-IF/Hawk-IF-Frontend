import { type AxiosResponse } from "axios";
import { type ISectionRepository } from "@application/ports/output/locations/ISectionRepositories";
import { BaseRepository } from "../BaseRepository";
import Section from "@/src/domain/entities/locations/SectionEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

type CampusResponse = {
  id: string;
  name: string;
  acronym: string;
};

type SectionResponse = {
  id: string;
  name: string;
  campus: CampusResponse;
};

type SectionPayload = {
  name?: string;
  campus_id?: string;
};

class SectionRepository extends BaseRepository implements ISectionRepository {
  async findAll(
    params?: PaginationParams & {
      name?: string;
      campuses?: Campus[];
    },
  ): Promise<PaginatedResult<{ section: Section; campus: Campus }>> {
    const { limit, offset } = params ?? {};

    return this.handlePaginatedRequest(
      async ({ offset, limit }) => {
        const { data } = await this.api.get<PaginatedResult<SectionResponse>>(
          "/organization/sections",
          {
            params: { offset, limit },
          },
        );

        return {
          total: data.total,
          data: data.data.map((element) => {
            return {
              section: Section.reconstruct(
                new UUID(element.id),
                element.name,
                new UUID(element.campus.id),
              ),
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
  ): Promise<{ section: Section; campus: Campus } | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<SectionResponse>(
        `/organization/sections/${id.value}`,
      );

      return {
        section: Section.reconstruct(
          new UUID(data.id),
          data.name,
          new UUID(data.campus.id),
        ),
        campus: Campus.reconstruct(
          new UUID(data.campus.id),
          data.campus.name,
          data.campus.acronym,
        ),
      };
    });
  }

  async save(section: Section): Promise<{ section: Section; campus: Campus }> {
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

      return {
        section: Section.reconstruct(
          new UUID(data.id),
          data.name,
          new UUID(data.campus.id),
        ),
        campus: Campus.reconstruct(
          new UUID(data.campus.id),
          data.campus.name,
          data.campus.acronym,
        ),
      };
    });
  }

  async update(
    section: Section,
  ): Promise<{ section: Section; campus: Campus }> {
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

      return {
        section: Section.reconstruct(
          new UUID(data.id),
          data.name,
          new UUID(data.campus.id),
        ),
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
      await this.api.delete(`/organization/sections/${id.value}`);
    });
  }
}

export default SectionRepository;
