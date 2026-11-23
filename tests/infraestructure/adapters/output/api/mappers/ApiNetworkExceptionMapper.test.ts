import { describe, test, expect } from "vitest";
import ApiNetworkExceptionMapper from "@api/mappers/ApiNetworkExceptionMapper";
import { NetworkException } from "@api/exceptions/NetworkException";
import { TimeoutException } from "@api/exceptions/TimeoutException";
import { ApiException } from "@api/exceptions/ApiException";

// Application Exceptions
import { ExternalServiceErrorException } from "@application/exceptions/ExternalServiceErrorException";

describe("ApiNetworkExceptionMapper", () => {
    const mapper = new ApiNetworkExceptionMapper();

    describe("supports", () => {
        test("deve retornar true quando o erro for uma instância de NetworkException", () => {
            const error = new NetworkException();

            expect(mapper.supports(error)).toBe(true);
        });

        test("deve retornar true quando o erro for uma instância de TimeoutException", () => {
            const error = new TimeoutException();

            expect(mapper.supports(error)).toBe(true);
        });

        test("deve retornar false quando o erro não for NetworkException nem TimeoutException", () => {
            expect(mapper.supports(new ApiException("Erro API", 500))).toBe(false);
            expect(mapper.supports(new Error("Erro comum"))).toBe(false);
            expect(mapper.supports(null)).toBe(false);
        });
    });

    describe("map", () => {
        test("deve relançar o erro original caso não seja NetworkException nem TimeoutException", () => {
            const unknownError = new Error("Erro inesperado");

            expect(() => mapper.map(unknownError)).toThrow(unknownError);
        });

        test("deve mapear NetworkException para ExternalServiceErrorException preservando mensagem e cause", () => {
            const networkError = new NetworkException("Sem conexão com a internet.");

            const result = mapper.map(networkError);

            expect(result).toBeInstanceOf(ExternalServiceErrorException);
            expect(result.message).toBe("Sem conexão com a internet.");
            expect(result.cause).toBe(networkError);
        });

        test("deve mapear TimeoutException para ExternalServiceErrorException preservando mensagem e cause", () => {
            const timeoutError = new TimeoutException("Tempo de requisição esgotado.");

            const result = mapper.map(timeoutError);

            expect(result).toBeInstanceOf(ExternalServiceErrorException);
            expect(result.message).toBe("Tempo de requisição esgotado.");
            expect(result.cause).toBe(timeoutError);
        });
    });
});
