import { describe, test, expect } from "vitest";
import { ExternalServiceUnavailableException } from "@application/exceptions/ExternalServiceUnavailableException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("ExternalServiceUnavailableException", () => {
    test("throw lança erro 'ExternalServiceUnavailableException'", () => {
        const exception = new ExternalServiceUnavailableException();

        expect(() => {
            throw exception;
        }).toThrow(ExternalServiceUnavailableException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new ExternalServiceUnavailableException(
            "O serviço de autenticação está fora do ar.",
        );

        expect(() => {
            throw exception;
        }).toThrow("O serviço de autenticação está fora do ar.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new ExternalServiceUnavailableException();

        expect(() => {
            throw exception;
        }).toThrow("O serviço externo está temporariamente indisponível.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new ExternalServiceUnavailableException();

        expect(exception.errorCode).toBe(
            TErrorCodes.ERR_EXTERNAL_SERVICE_UNAVAILABLE,
        );
    });
});
