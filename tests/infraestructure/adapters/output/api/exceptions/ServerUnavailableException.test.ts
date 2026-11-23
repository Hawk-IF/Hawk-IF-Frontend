import { describe, test, expect } from "vitest";
import { ServerUnavailableException } from "@api/exceptions/ServerUnavailableException";
import { TErrorCodes } from "@api/exceptions/BaseException";

describe("ServerUnavailableException", () => {
    test("throw lança erro 'ServerUnavailableException'", () => {
        const exception = new ServerUnavailableException();

        expect(() => {
            throw exception;
        }).toThrow(ServerUnavailableException);
    });

    test("o lançamento do erro retorna uma mensagem de erro", () => {
        const exception = new ServerUnavailableException(
            "Serviço em manutenção temporária.",
        );

        expect(() => {
            throw exception;
        }).toThrow("Serviço em manutenção temporária.");
    });

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => {
        const exception = new ServerUnavailableException();

        expect(() => {
            throw exception;
        }).toThrow("Servidor indisponível.");
    });

    test("código de erro corresponde à exception", () => {
        const exception = new ServerUnavailableException();

        expect(exception.errorCode).toBe(TErrorCodes.ERR_SERVER_UNAVAILABLE);
    });
});
