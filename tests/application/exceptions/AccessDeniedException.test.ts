import { describe, test, expect } from "vitest";
import { AccessDeniedException } from "@/src/application/exceptions/AccessDeniedException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("AccessDeniedException", () => {
    test("throw lança erro 'AccessDeniedException'", () => {
        const exception = new AccessDeniedException();

        expect(() => {
            throw exception;
        }).toThrow(AccessDeniedException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new AccessDeniedException(
            "Acesso negado ao recurso solicitado.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Acesso negado ao recurso solicitado.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new AccessDeniedException();

        expect(() => {
            throw exception;
        }).toThrow("Você não tem permissão para executar esta operação.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new AccessDeniedException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_ACCESS_DENIED);
    });
});
