import { describe, test, expect } from "vitest";
import { SessionExpiredException } from "@/src/application/exceptions/SessionExpiredException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("SessionExpiredException", () => {
    test("throw lança erro 'SessionExpiredException'", () => {
        const exception = new SessionExpiredException();

        expect(() => {
            throw exception;
        }).toThrow(SessionExpiredException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new SessionExpiredException(
            "Token de acesso expirado ou inválido.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Token de acesso expirado ou inválido.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new SessionExpiredException();

        expect(() => {
            throw exception;
        }).toThrow("Sua sessão expirou. Faça login novamente para continuar.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new SessionExpiredException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_SESSION_EXPIRED);
    });
});
