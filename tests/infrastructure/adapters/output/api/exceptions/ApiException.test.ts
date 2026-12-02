import { describe, test, expect } from "vitest";
import { ApiException } from "@api/exceptions/ApiException";
import { TErrorCodes } from "@api/exceptions/BaseException";

describe("ApiException", () => {
    test("throw lança erro 'ApiException'", () => {
        const apiException = new ApiException("Usuário não autenticado.", 401)

        expect(() => {throw apiException}).toThrow(ApiException)
    })

    test("o lançamento do erro retorna uma mensagem de erro", () => { 
        const apiException = new ApiException("Usuário não autenticado.", 401)

        expect(() => {throw apiException}).toThrow("Usuário não autenticado.")
    })

    test("armazena o código de status http do erro", () => { 
        const apiException = new ApiException("Usuário não autenticado.", 401)

        expect(apiException.status).toBe(401)
    })

    test("código de erro corresponde à exception", () => { 
        const apiException = new ApiException("Usuário não autenticado.", 401)

        expect(apiException.errorCode).toBe(TErrorCodes.ERR_API)
    })
})