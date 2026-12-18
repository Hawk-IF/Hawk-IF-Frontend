import { type AxiosResponse } from "axios";
import { type IInstitutionRepository } from "@/src/application/ports/output/locations/IInstitutionRepositories";
import { BaseRepository } from "../BaseRepository";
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

type InstitutionPayload = {
  name?: string;
  acronym?: string;
};

class InstitutionRepository
  extends BaseRepository
  implements IInstitutionRepository
{
  async findAll(
    params?: PaginationParams,
  ): Promise<PaginatedResult<Institution>> {
    const { limit, offset } = params ?? {};

    return this.handlePaginatedRequest(
      async ({ offset, limit }) => {
        const { data } = await this.api.get<
          PaginatedResult<InstitutionResponse>
        >("/organization/institutions", {
          params: { offset, limit },
        });

        return {
          total: data.total,
          data: data.data.map((element) =>
            Institution.reconstruct(
              new UUID(element.id),
              element.name,
              element.acronym,
            ),
          ),
        };
      },
      { limit, offset },
    );
  }

  async findById(id: UUID): Promise<Institution | null> {
    return this.handleNullableRequest(async () => {
      const { data } = await this.api.get<InstitutionResponse>(
        `/organization/institutions/${id.value}`,
      );

      return Institution.reconstruct(
        new UUID(data.id),
        data.name,
        data.acronym,
      );
    });
  }

  async save(institution: Institution): Promise<Institution> {
    return this.handleRequest(async () => {
      const payload: InstitutionPayload = {
        name: institution.name,
        acronym: institution.acronym,
      };

      const { data } = await this.api.post<
        InstitutionResponse,
        AxiosResponse<InstitutionResponse>,
        InstitutionPayload
      >("/organization/institutions", payload);

      return Institution.reconstruct(
        new UUID(data.id),
        data.name,
        data.acronym,
      );
    });
  }

  async update(institution: Institution): Promise<Institution> {
    return this.handleRequest(async () => {
      const payload: InstitutionPayload = {
        name: institution.name,
        acronym: institution.acronym,
      };

      const { data } = await this.api.patch<
        InstitutionResponse,
        AxiosResponse<InstitutionResponse>,
        InstitutionPayload
      >(`/organization/institutions/${institution.id?.value}`, payload);

      return Institution.reconstruct(
        new UUID(data.id),
        data.name,
        data.acronym,
      );
    });
  }

  async delete(id: UUID): Promise<void> {
    return this.handleRequest(async () => {
      await this.api.delete(`/organization/institutions/${id.value}`);
    });
  }
}

export default InstitutionRepository;
