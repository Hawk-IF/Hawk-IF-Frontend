import { type AxiosResponse } from "axios";
import { type ICampusRepository } from "@application/ports/output/locations/ICampusRepositories";
import { BaseRepository } from "../BaseRepository";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Institution from "@/src/domain/entities/locations/InstitutionEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

type InstitutionResponse = {
  id: string;
  name: string;
  acronym: string;
};

type CampusResponse = {
  id: string;
  name: string;
  acronym: string;
  institution: InstitutionResponse;
};

type CampusPayload = {
  name?: string;
  acronym?: string;
  institution_id?: string;
};

class CampusRepository extends BaseRepository implements ICampusRepository {
  async findAll(
    params?: PaginationParams & {
      institution?: Institution;
    },
  ): Promise<PaginatedResult<{ campus: Campus; institution: Institution }>> {
    const { limit, offset, institution } = params ?? {};

    return this.handlePaginatedRequest(
      async ({ offset, limit }) => {
        const { data } = await this.api.get<PaginatedResult<CampusResponse>>(
          "/organization/campuses",
          {
            params: { offset, limit, institution_id: institution?.id?.value },
          },
        );

        return {
          total: data.total,
          data: data.data.map((element) => {
            return {
              campus: Campus.reconstruct(
                new UUID(element.id),
                element.name,
                element.acronym,
                new UUID(element.institution.id),
              ),
              institution: Institution.reconstruct(
                new UUID(element.institution.id),
                element.institution.name,
                element.institution.acronym,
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
  ): Promise<{ campus: Campus; institution: Institution } | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<CampusResponse>(
        `/organization/campuses/${id.value}`,
      );

      return {
        campus: Campus.reconstruct(
          new UUID(data.id),
          data.name,
          data.acronym,
          new UUID(data.institution.id),
        ),
        institution: Institution.reconstruct(
          new UUID(data.institution.id),
          data.institution.name,
          data.institution.acronym,
        ),
      };
    });
  }

  async save(
    campus: Campus,
  ): Promise<{ campus: Campus; institution: Institution }> {
    return this.handleRequest(async () => {
      const payload: CampusPayload = {
        name: campus.name,
        acronym: campus.acronym,
        institution_id: campus.institution_id?.value,
      };

      const { data } = await this.api.post<
        CampusResponse,
        AxiosResponse<CampusResponse>,
        CampusPayload
      >("/organization/campuses", payload);

      return {
        campus: Campus.reconstruct(
          new UUID(data.id),
          data.name,
          data.acronym,
          new UUID(data.institution.id),
        ),
        institution: Institution.reconstruct(
          new UUID(data.institution.id),
          data.institution.name,
          data.institution.acronym,
        ),
      };
    });
  }

  async update(
    campus: Campus,
  ): Promise<{ campus: Campus; institution: Institution }> {
    return this.handleRequest(async () => {
      const payload: CampusPayload = {
        name: campus.name,
        acronym: campus.acronym,
        institution_id: campus.institution_id?.value,
      };

      const { data } = await this.api.patch<
        CampusResponse,
        AxiosResponse<CampusResponse>,
        CampusPayload
      >(`/organization/campuses/${campus.id?.value}`, payload);

      return {
        campus: Campus.reconstruct(
          new UUID(data.id),
          data.name,
          data.acronym,
          new UUID(data.institution.id),
        ),
        institution: Institution.reconstruct(
          new UUID(data.institution.id),
          data.institution.name,
          data.institution.acronym,
        ),
      };
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/campuses/${id.value}`);
    });
  }
}

export default CampusRepository;
