import { describe, test, expect } from "vitest";
import { TimeoutException } from "@api/exceptions/TimeoutException";
import { TErrorCodes } from "@api/exceptions/BaseException";

describe("TimeoutException", () => {
    test("throw lança erro 'TimeoutException'", () => {
        const exception = new TimeoutException();

        expect(() => {
            throw exception;
        }).toThrow(TimeoutException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new TimeoutException(
            "A operação demorou mais que o esperado.",
        );

        expect(() => {
            throw exception;
        }).toThrow("A operação demorou mais que o esperado.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new TimeoutException();

        expect(() => {
            throw exception;
        }).toThrow("Tempo de requisição esgotado.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new TimeoutException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_TIMEOUT);
    });
});
