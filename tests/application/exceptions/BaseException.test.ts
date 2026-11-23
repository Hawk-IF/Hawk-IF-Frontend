import { describe, test, expect } from "vitest";
import BaseException, { TErrorCodes } from "@application/exceptions/BaseException";

class FakeApplicationException extends BaseException {
    constructor(
        message: string = "FakeApplicationException1_Message",
        options?: ErrorOptions,
    ) {
        super(
            "FakeApplicationException1",
            message,
            TErrorCodes.ERR_RESOURCE_NOT_FOUND,
            options,
        );
    }
}

function ThrowNewFakeApplicationException(
    message?: string,
    options?: ErrorOptions,
): void {
    throw new FakeApplicationException(message, options);
}

describe("BaseException", () => {
    test("throw lança erro de acordo com o tipo da exception", () => {
        expect(() => ThrowNewFakeApplicationException()).toThrow(
            FakeApplicationException,
        );
    });

    test("mantém a cadeia de protótipos como instância de BaseException e Error", () => {
        const fakeApplicationException = new FakeApplicationException();

        expect(fakeApplicationException).toBeInstanceOf(BaseException);
        expect(fakeApplicationException).toBeInstanceOf(Error);
    });

    test("armazena o nome passado para a exception", () => {
        const fakeApplicationException = new FakeApplicationException();

        expect(fakeApplicationException.name).toBe("FakeApplicationException1");
    });

    test("o lançamento do erro retorna mensagem passada", () => {
        expect(() =>
            ThrowNewFakeApplicationException("test error message"),
        ).toThrow("test error message");
    });

    test("armazena código de erro conforme o tipo de exception", () => {
        const fakeApplicationException = new FakeApplicationException();

        expect(fakeApplicationException.errorCode).toBe(
            "ERR_RESOURCE_NOT_FOUND",
        );
    });

    test("armazena o erro original na propriedade cause quando options for passado", () => {
        const originalError = new Error("Erro técnico subjacente");
        const fakeApplicationException = new FakeApplicationException(
            "Erro de aplicação",
            { cause: originalError },
        );

        expect(fakeApplicationException.cause).toBe(originalError);
    });

    test("mantém cause como undefined quando options não for passado", () => {
        const fakeApplicationException = new FakeApplicationException();

        expect(fakeApplicationException.cause).toBeUndefined();
    });
});
