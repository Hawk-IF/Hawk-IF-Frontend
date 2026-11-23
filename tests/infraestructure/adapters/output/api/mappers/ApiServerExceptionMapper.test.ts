import { describe, test, expect } from "vitest";
import ApiServerExceptionMapper from "@api/mappers/ApiServerExceptionMapper";
import { ServerUnavailableException } from "@api/exceptions/ServerUnavailableException";
import { ApiException } from "@api/exceptions/ApiException";

// Application Exceptions
import { ExternalServiceUnavailableException } from "@application/exceptions/ExternalServiceUnavailableException";

describe("ApiServerExceptionMapper", () => {
    const mapper = new ApiServerExceptionMapper();

    describe("supports", () => {
        test("deve retornar true quando o erro for uma instância de ServerUnavailableException", () => {
            const error = new ServerUnavailableException();

            expect(mapper.supports(error)).toBe(true);
        });

        test("deve retornar false quando o erro não for uma instância de ServerUnavailableException", () => {
            expect(mapper.supports(new ApiException("Erro API", 500))).toBe(false);
            expect(mapper.supports(new Error("Erro comum"))).toBe(false);
            expect(mapper.supports(null)).toBe(false);
        });
    });

    describe("map", () => {
        test("deve relançar o erro original caso não seja uma instância de ServerUnavailableException", () => {
            const unknownError = new Error("Erro inesperado");

            expect(() => mapper.map(unknownError)).toThrow(unknownError);
        });

        test("deve mapear ServerUnavailableException para ExternalServiceUnavailableException preservando mensagem e cause", () => {
            const serverError = new ServerUnavailableException("Servidor em manutenção.");

            const result = mapper.map(serverError);

            expect(result).toBeInstanceOf(ExternalServiceUnavailableException);
            expect(result.message).toBe("Servidor em manutenção.");
            expect(result.cause).toBe(serverError);
        });
    });
});
