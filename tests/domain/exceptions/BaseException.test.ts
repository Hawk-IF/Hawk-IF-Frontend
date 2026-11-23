import { describe, test, expect } from "vitest";
import BaseException, { TErrorCodes } from "@domain/exceptions/BaseException";

class FakeDomainException extends BaseException {
    constructor(
        message: string = "FakeDomainException1_Message",
        options?: ErrorOptions,
    ) {
        super(
            "FakeDomainException1",
            message,
            TErrorCodes.ERR_VALIDATOR,
            options,
        );
    }
}

function ThrowNewFakeDomainException(
    message?: string,
    options?: ErrorOptions,
): void {
    throw new FakeDomainException(message, options);
}

describe("BaseException (Domain)", () => {
    test("throw lança erro de acordo com o tipo da exception", () => {
        expect(() => ThrowNewFakeDomainException()).toThrow(
            FakeDomainException,
        );
    });

    test("mantém a cadeia de protótipos como instância de BaseException e Error", () => {
        const fakeDomainException = new FakeDomainException();

        expect(fakeDomainException).toBeInstanceOf(BaseException);
        expect(fakeDomainException).toBeInstanceOf(Error);
    });

    test("armazena o nome passado para a exception", () => {
        const fakeDomainException = new FakeDomainException();

        expect(fakeDomainException.name).toBe("FakeDomainException1");
    });

    test("o lançamento do erro retorna mensagem passada", () => {
        expect(() =>
            ThrowNewFakeDomainException("test error message"),
        ).toThrow("test error message");
    });

    test("armazena código de erro conforme o tipo de exception", () => {
        const fakeDomainException = new FakeDomainException();

        expect(fakeDomainException.errorCode).toBe("ERR_VALIDATOR");
    });

    test("armazena o erro original na propriedade cause quando options for passado", () => {
        const originalError = new Error("Erro interno de validação");
        const fakeDomainException = new FakeDomainException(
            "Erro de domínio",
            { cause: originalError },
        );

        expect(fakeDomainException.cause).toBe(originalError);
    });

    test("mantém cause como undefined quando options não for passado", () => {
        const fakeDomainException = new FakeDomainException();

        expect(fakeDomainException.cause).toBeUndefined();
    });
});
