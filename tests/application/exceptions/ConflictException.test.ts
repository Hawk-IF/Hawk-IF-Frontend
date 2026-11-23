import { describe, test, expect } from "vitest";
import { ConflictException } from "@application/exceptions/ConflictException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("ConflictException", () => {
    test("throw lança erro 'ConflictException'", () => {
        const exception = new ConflictException();

        expect(() => {
            throw exception;
        }).toThrow(ConflictException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new ConflictException(
            "Já existe um registro cadastrado com esses dados.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Já existe um registro cadastrado com esses dados.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new ConflictException();

        expect(() => {
            throw exception;
        }).toThrow("O recurso apresenta um conflito com o estado atual.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new ConflictException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_CONFLICT);
    });
});
