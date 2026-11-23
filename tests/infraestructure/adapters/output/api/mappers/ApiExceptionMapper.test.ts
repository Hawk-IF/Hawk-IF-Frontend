import { describe, test, expect } from "vitest";
import ApiExceptionMapper from "@api/mappers/ApiExceptionMapper";
import { ApiException } from "@api/exceptions/ApiException";

// Application Exceptions
import { UnauthorizedException } from "@application/exceptions/UnauthorizedException";
import { ForbiddenException } from "@application/exceptions/ForbiddenException";
import { ResourceNotFoundException } from "@application/exceptions/ResourceNotFoundException";
import { ConflictException } from "@application/exceptions/ConflictException";

describe("ApiExceptionMapper", () => {
    const mapper = new ApiExceptionMapper();

    describe("supports", () => {
        test("deve retornar true quando o erro for uma instância de ApiException", () => {
            const error = new ApiException("Erro de API", 400);

            expect(mapper.supports(error)).toBe(true);
        });

        test("deve retornar false quando o erro não for uma instância de ApiException", () => {
            expect(mapper.supports(new Error("Erro comum"))).toBe(false);
            expect(mapper.supports("string de erro")).toBe(false);
            expect(mapper.supports(null)).toBe(false);
        });
    });

    describe("map", () => {
        test("deve relançar o erro original caso não seja uma instância de ApiException", () => {
            const unknownError = new Error("Erro inesperado");

            expect(() => mapper.map(unknownError)).toThrow(unknownError);
        });

        test("deve mapear status 401 para UnauthorizedException preservando o cause", () => {
            const apiError = new ApiException("Não autorizado", 401);

            const result = mapper.map(apiError);

            expect(result).toBeInstanceOf(UnauthorizedException);
            expect(result.cause).toBe(apiError);
        });

        test("deve mapear status 403 para ForbiddenException preservando o cause", () => {
            const apiError = new ApiException("Acesso negado", 403);

            const result = mapper.map(apiError);

            expect(result).toBeInstanceOf(ForbiddenException);
            expect(result.cause).toBe(apiError);
        });

        test("deve mapear status 404 para ResourceNotFoundException preservando o cause", () => {
            const apiError = new ApiException("Não encontrado", 404);

            const result = mapper.map(apiError);

            expect(result).toBeInstanceOf(ResourceNotFoundException);
            expect(result.cause).toBe(apiError);
        });

        test("deve mapear status 409 para ConflictException preservando o cause", () => {
            const apiError = new ApiException("Conflito", 409);

            const result = mapper.map(apiError);

            expect(result).toBeInstanceOf(ConflictException);
            expect(result.cause).toBe(apiError);
        });

        test.each([400, 422, 500])(
            "deve retornar a própria ApiException sem modificações para o status %i",
            (status) => {
                const apiError = new ApiException("Erro não mapeado", status);

                const result = mapper.map(apiError);

                expect(result).toBe(apiError);
            },
        );
    });
});
