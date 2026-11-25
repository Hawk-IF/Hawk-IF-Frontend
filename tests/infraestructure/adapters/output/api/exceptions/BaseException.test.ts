import { describe, test, expect } from "vitest";
import BaseException, { TErrorCodes } from "@api/exceptions/BaseException";

class FakeApiException extends BaseException {
    constructor(
        message: string = "FakeApiException1_Message",
        options?: ErrorOptions,
    ) {
        super(message, TErrorCodes.ERR_API, options);
    }
}

function ThrowNewFakeApiException(
    message?: string,
    options?: ErrorOptions,
): void {
    throw new FakeApiException(message, options);
}

describe("BaseException (API)", () => {
    test("throw lança erro de acordo com o tipo da exception", () => {
        expect(() => ThrowNewFakeApiException()).toThrow(FakeApiException);
    });

    test("mantém a cadeia de protótipos como instância de BaseException e Error", () => {
        const fakeApiException = new FakeApiException();

        expect(fakeApiException).toBeInstanceOf(BaseException);
        expect(fakeApiException).toBeInstanceOf(Error);
    });

    test("armazena o nome passado para a exception conforme o nome da classe", () => {
        const fakeApiException = new FakeApiException();

        expect(fakeApiException.name).toBe("FakeApiException");
    });

    test("o lançamento do erro retorna mensagem passada", () => {
        expect(() => ThrowNewFakeApiException("test error message")).toThrow(
            "test error message",
        );
    });

    test("armazena código de erro conforme o tipo de exception", () => {
        const fakeApiException = new FakeApiException();

        expect(fakeApiException.errorCode).toBe("ERR_API");
    });

    test("armazena o erro original na propriedade cause quando options for passado", () => {
        const originalError = new Error("Axios network error");
        const fakeApiException = new FakeApiException("Erro de API", {
            cause: originalError,
        });

        expect(fakeApiException.cause).toBe(originalError);
    });

    test("mantém cause como undefined quando options não for passado", () => {
        const fakeApiException = new FakeApiException();

        expect(fakeApiException.cause).toBeUndefined();
    });
});
