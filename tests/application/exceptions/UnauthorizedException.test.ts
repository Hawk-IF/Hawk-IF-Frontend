import { describe, test, expect } from "vitest";
import { UnauthorizedException } from "@application/exceptions/UnauthorizedException";
import { TErrorCodes } from "@application/exceptions/BaseException";

describe("UnauthorizedException", () => {
    test("throw lança erro 'UnauthorizedException'", () => {
        const exception = new UnauthorizedException();

        expect(() => {
            throw exception;
        }).toThrow(UnauthorizedException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new UnauthorizedException(
            "Token de acesso expirado ou inválido.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Token de acesso expirado ou inválido.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new UnauthorizedException();

        expect(() => {
            throw exception;
        }).toThrow("Usuário não autenticado.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new UnauthorizedException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_UNAUTHORIZED);
    });
});
