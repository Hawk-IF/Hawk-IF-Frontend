import { describe, test, expect } from "vitest";
import { ForbiddenException } from "@application/exceptions/ForbiddenException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("ForbiddenException", () => {
    test("throw lança erro 'ForbiddenException'", () => {
        const exception = new ForbiddenException();

        expect(() => {
            throw exception;
        }).toThrow(ForbiddenException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new ForbiddenException(
            "Acesso negado ao recurso solicitado.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Acesso negado ao recurso solicitado.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new ForbiddenException();

        expect(() => {
            throw exception;
        }).toThrow("Você não tem permissão para executar esta operação.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new ForbiddenException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_FORBIDDEN);
    });
});
