import { type AxiosResponse } from "axios";
import { type ICampusRepository } from "@application/ports/output/locations/ICampusRepositories";
import { BaseRepository } from "../BaseRepository";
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
  institution_id: string;
};

type CampusPayload = {
  name?: string;
  acronym?: string;
  institution_id?: string;
};

class CampusRepository extends BaseRepository implements ICampusRepository {
  async findAll(
    paginationParams?: PaginationParams,
    institution_id?: UUID,
  ): Promise<PaginatedResult<Campus>> {
    return this.handlePaginatedRequest(async ({ offset, limit }) => {
      const { data } = await this.api.get<PaginatedResult<CampusResponse>>(
        "/organization/campuses",
        {
          params: { offset, limit, institution_id: institution_id?.value },
        },
      );

      return {
        total: data.total,
        data: data.data.map((element) =>
          Campus.reconstruct(
            new UUID(element.id),
            element.name,
            element.acronym,
            new UUID(element.institution_id),
          ),
        ),
      };
    }, paginationParams);
  }

  async findById(id: UUID): Promise<Campus | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<CampusResponse>(
        `/organization/campuses/${id.value}`,
      );

      return Campus.reconstruct(
        new UUID(data.id),
        data.name,
        data.acronym,
        new UUID(data.institution_id),
      );
    });
  }

  async save(campus: Campus): Promise<Campus> {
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

      return Campus.reconstruct(
        new UUID(data.id),
        data.name,
        data.acronym,
        new UUID(data.institution_id),
      );
    });
  }

  async update(campus: Campus): Promise<Campus> {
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

      return Campus.reconstruct(
        new UUID(data.id),
        data.name,
        data.acronym,
        new UUID(data.institution_id),
      );
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/campuses/${id.value}`);
    });
  }
}

export default CampusRepository;
