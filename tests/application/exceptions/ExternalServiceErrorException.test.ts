import { describe, test, expect } from "vitest";
import { ExternalServiceErrorException } from "@application/exceptions/ExternalServiceErrorException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("ExternalServiceErrorException", () => {
    test("throw lança erro 'ExternalServiceErrorException'", () => {
        const exception = new ExternalServiceErrorException();

        expect(() => {
            throw exception;
        }).toThrow(ExternalServiceErrorException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new ExternalServiceErrorException(
            "Falha na comunicação com o gateway de pagamento.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Falha na comunicação com o gateway de pagamento.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new ExternalServiceErrorException();

        expect(() => {
            throw exception;
        }).toThrow(
            "Ocorreu um erro ao processar a solicitação no serviço externo.",
        );
    });

    test("código de erro corresponde à exception", () => {
        const exception = new ExternalServiceErrorException();

        expect(exception.errorCode).toBe(
            TErrorCodes.ERR_EXTERNAL_SERVICE_ERROR,
        );
    });
});
