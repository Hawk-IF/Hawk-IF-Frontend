import { describe, test, expect } from "vitest";
import { ResourceNotFoundException } from "@application/exceptions/ResourceNotFoundException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("ResourceNotFoundException", () => {
    test("throw lança erro 'ResourceNotFoundException'", () => {
        const exception = new ResourceNotFoundException();

        expect(() => {
            throw exception;
        }).toThrow(ResourceNotFoundException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new ResourceNotFoundException(
            "Usuário não encontrado.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Usuário não encontrado.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new ResourceNotFoundException();

        expect(() => {
            throw exception;
        }).toThrow("Recurso não encontrado.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new ResourceNotFoundException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_RESOURCE_NOT_FOUND);
    });
});
