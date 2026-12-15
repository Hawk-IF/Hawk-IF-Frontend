import { describe, test, expect, vi, beforeEach } from "vitest";

import GetAllCampusesUseCase from "@application/usecases/locations/GetAllCampusesUseCase";
import type { ICampusRepository } from "@application/ports/output/locations/ICampusRepositories";

import Institution from "@/src/domain/entities/locations/InstitutionEntity";
import UUID from "@domain/valueObjects/UUID";
import type { PaginatedResult } from "@/src/application/ports/shared/Pagination";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

describe("GetAllCampusesUseCase", () => {
  let getAllCampusesUseCase: GetAllCampusesUseCase;
  let mockCampusRepository: Pick<ICampusRepository, "findAll">;

  beforeEach(() => {
    mockCampusRepository = {
      findAll: vi.fn(),
    };

    getAllCampusesUseCase = new GetAllCampusesUseCase(
      mockCampusRepository as ICampusRepository,
    );
  });

  test("deve buscar todos os campi sem filtro de instituição quando institution_id não for fornecido", async () => {
    const pagination = { offset: 0, limit: 10 };

    const expectedResult = {
      data: [
        {
          id: "20000000-0000-4000-8000-000000000001",
          name: "Campus Central",
        },
      ],
      total: 1,
    } as unknown as PaginatedResult<{ campus: Campus; institution: Institution }>;

    vi.mocked(mockCampusRepository.findAll).mockResolvedValueOnce(
      expectedResult,
    );

    const result = await getAllCampusesUseCase.execute(pagination);

    expect(mockCampusRepository.findAll).toHaveBeenCalledOnce();
    expect(mockCampusRepository.findAll).toHaveBeenCalledWith(pagination);
    expect(result).toEqual(expectedResult);
  });

  test("deve buscar campi filtrados pela instituição reconstruída quando institution_id for fornecido", async () => {
    const pagination = { offset: 0, limit: 10 };
    const institutionId = "123e4567-e89b-12d3-a456-426614174000";

    const expectedResult = {
      data: [
        {
          id: "20000000-0000-4000-8000-000000000002",
          name: "Campus Norte",
        },
      ],
      total: 1,
    } as unknown as PaginatedResult<{ campus: Campus; institution: Institution }>;

    vi.mocked(mockCampusRepository.findAll).mockResolvedValueOnce(
      expectedResult,
    );

    const result = await getAllCampusesUseCase.execute(
      pagination,
      institutionId,
    );

    expect(mockCampusRepository.findAll).toHaveBeenCalledOnce();

    const [calledPagination, calledInstitution] =
      vi.mocked(mockCampusRepository.findAll).mock.calls[0];

    expect(calledPagination).toEqual(pagination);
    expect(calledInstitution).toBeInstanceOf(Institution);
    expect(calledInstitution?.id).toEqual(new UUID(institutionId));
    expect(result).toEqual(expectedResult);
  });

  test("deve buscar todos os campi sem parâmetros de paginação e sem filtro de instituição", async () => {
    const expectedResult = {
      data: [
        {
          id: "20000000-0000-4000-8000-000000000003",
          name: "Campus Sul",
        },
      ],
      total: 1,
    } as unknown as PaginatedResult<{ campus: Campus; institution: Institution }>;

    vi.mocked(mockCampusRepository.findAll).mockResolvedValueOnce(
      expectedResult,
    );

    const result = await getAllCampusesUseCase.execute();

    expect(mockCampusRepository.findAll).toHaveBeenCalledOnce();
    expect(mockCampusRepository.findAll).toHaveBeenCalledWith(undefined);
    expect(result).toEqual(expectedResult);
  });
});