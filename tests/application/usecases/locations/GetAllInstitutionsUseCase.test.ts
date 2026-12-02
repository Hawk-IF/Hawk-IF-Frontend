
import { describe, test, expect, vi, beforeEach } from "vitest";

import GetAllInstitutionsUseCase from "@application/usecases/locations/GetAllInstitutionsUseCase";

import type { IInstitutionRepository } from "@application/ports/output/locations/IInstitutionRepositories";
import type {
    PaginationParams,
    PaginatedResult,
} from "@application/ports/shared/Pagination";

import type Institution from "@domain/entities/locations/InstitutionEntity";

describe("GetAllInstitutionsUseCase", () => {
    let getAllInstitutionsUseCase: GetAllInstitutionsUseCase;

    let mockInstitutionRepository: Pick<IInstitutionRepository, "findAll">;

    beforeEach(() => {
        mockInstitutionRepository = {
            findAll: vi.fn(),
        };

        getAllInstitutionsUseCase = new GetAllInstitutionsUseCase(
            mockInstitutionRepository as IInstitutionRepository
        );
    });

    test("deve buscar todas as instituições sem parâmetros de paginação quando não forem fornecidos", async () => {
        const expectedResult = {
            data: [{ id: "1", name: "Instituição Central" }],
            total: 1,
        } as unknown as PaginatedResult<Institution>;

        vi.mocked(mockInstitutionRepository.findAll).mockResolvedValueOnce(
            expectedResult
        );

        const result = await getAllInstitutionsUseCase.execute();

        expect(mockInstitutionRepository.findAll).toHaveBeenCalledOnce();
        expect(mockInstitutionRepository.findAll).toHaveBeenCalledWith(
            undefined
        );

        expect(result).toEqual(expectedResult);
    });

    test("deve buscar todas as instituições utilizando os parâmetros de paginação fornecidos", async () => {
        const pagination: PaginationParams = {
            offset: 0,
            limit: 10,
        };

        const expectedResult = {
            data: [{ id: "1", name: "Instituição Central" }],
            total: 1,
        } as unknown as PaginatedResult<Institution>;

        vi.mocked(mockInstitutionRepository.findAll).mockResolvedValueOnce(
            expectedResult
        );

        const result = await getAllInstitutionsUseCase.execute(pagination);

        expect(mockInstitutionRepository.findAll).toHaveBeenCalledOnce();
        expect(mockInstitutionRepository.findAll).toHaveBeenCalledWith(
            pagination
        );

        expect(result).toEqual(expectedResult);
    });
});
