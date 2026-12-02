
import { describe, test, expect, vi, beforeEach } from "vitest";
import type { AxiosInstance } from "axios";

import { BaseRepository } from "@api/repositories/BaseRepository";
import type ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";

import { ApiException } from "@api/exceptions/ApiException";

import type {
    PaginationParams,
    PaginatedResult,
} from "@application/ports/shared/Pagination";

class BaseRepositoryTest extends BaseRepository {
    executeRequest<T>(operation: () => Promise<T>) {
        return this.handleRequest(operation);
    }

    executeNullableRequest<T>(operation: () => Promise<T>) {
        return this.handleNullableRequest(operation);
    }

    executePaginatedRequest<T>(
        operation: (params: { offset: number; limit: number }) => Promise<PaginatedResult<T>>,
        params?: PaginationParams
    ) {
        return this.handlePaginatedRequest(operation, params);
    }
}

describe("BaseRepository", () => {
    let repository: BaseRepositoryTest;
    let createMock: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        createMock = vi.fn();

        const exceptionMapper = {
            create: createMock,
        } as unknown as ExceptionMapperFactory;

        repository = new BaseRepositoryTest(
            {} as AxiosInstance,
            exceptionMapper
        );
    });

    describe("handleRequest", () => {
        test("deve retornar o resultado da operação quando executada com sucesso", async () => {
            const expectedResult = { id: "1", name: "Teste" };
            const operation = vi.fn().mockResolvedValue(expectedResult);

            const result = await repository.executeRequest(operation);

            expect(operation).toHaveBeenCalledOnce();
            expect(result).toEqual(expectedResult);
            expect(createMock).not.toHaveBeenCalled();
        });

        test("deve mapear e lançar a exceção quando a operação falhar", async () => {
            const originalError = new Error("Erro original");
            const mappedError = new Error("Erro mapeado");

            const operation = vi.fn().mockRejectedValue(originalError);

            createMock.mockReturnValueOnce(mappedError);

            await expect(
                repository.executeRequest(operation)
            ).rejects.toBe(mappedError);

            expect(operation).toHaveBeenCalledOnce();
            expect(createMock).toHaveBeenCalledOnce();
            expect(createMock).toHaveBeenCalledWith(originalError);
        });
    });

    describe("handleNullableRequest", () => {
        test("deve retornar o resultado quando a operação for bem-sucedida", async () => {
            const expectedResult = { id: "1", name: "Teste" };
            const operation = vi.fn().mockResolvedValue(expectedResult);

            const result = await repository.executeNullableRequest(operation);

            expect(result).toEqual(expectedResult);
            expect(createMock).not.toHaveBeenCalled();
        });

        test("deve retornar null quando a operação resultar em ApiException 404", async () => {
            const notFoundException = new ApiException("Nenhum recurso encontrado", 404);

            const operation = vi.fn().mockRejectedValue(notFoundException);

            createMock.mockReturnValueOnce(notFoundException);

            const result = await repository.executeNullableRequest(operation);

            expect(result).toBeNull();
            expect(createMock).toHaveBeenCalledWith(notFoundException);
        });

        test("deve propagar a exceção quando o erro não for 404", async () => {
            const apiException = new ApiException("Não foi possível conectar ao servidor.", 500);

            const operation = vi.fn().mockRejectedValue(apiException);

            createMock.mockReturnValueOnce(apiException);

            await expect(
                repository.executeNullableRequest(operation)
            ).rejects.toBe(apiException);

            expect(createMock).toHaveBeenCalledWith(apiException);
        });
    });

    describe("handlePaginatedRequest", () => {
        test("deve utilizar os valores padrão de paginação quando não forem fornecidos", async () => {
            const expectedResult = {
                data: ["Campus Central"],
                total: 1,
            } as PaginatedResult<string>;

            const operation = vi.fn().mockResolvedValue(expectedResult);

            const result = await repository.executePaginatedRequest(operation);

            expect(operation).toHaveBeenCalledOnce();
            expect(operation).toHaveBeenCalledWith({
                offset: 0,
                limit: 50,
            });

            expect(result).toEqual(expectedResult);
        });

        test("deve utilizar os parâmetros de paginação fornecidos", async () => {
            const pagination = { offset: 10, limit: 20 };

            const expectedResult = {
                data: ["Campus Central"],
                total: 1,
            } as PaginatedResult<string>;

            const operation = vi.fn().mockResolvedValue(expectedResult);

            const result = await repository.executePaginatedRequest(
                operation,
                pagination
            );

            expect(operation).toHaveBeenCalledWith(pagination);
            expect(result).toEqual(expectedResult);
        });

        test("deve limitar o offset mínimo a zero", async () => {
            const operation = vi.fn().mockResolvedValue({
                data: [],
                total: 0,
            });

            await repository.executePaginatedRequest(operation, {
                offset: -10,
                limit: 20,
            });

            expect(operation).toHaveBeenCalledWith({
                offset: 0,
                limit: 20,
            });
        });

        test("deve limitar o tamanho da página ao máximo permitido", async () => {
            const operation = vi.fn().mockResolvedValue({
                data: [],
                total: 0,
            });

            await repository.executePaginatedRequest(operation, {
                offset: 0,
                limit: 100,
            });

            expect(operation).toHaveBeenCalledWith({
                offset: 0,
                limit: 50,
            });
        });
    });
});
