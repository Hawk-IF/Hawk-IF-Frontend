import { describe, test, expect } from "vitest";
import { NetworkException } from "@api/exceptions/NetworkException";
import { TErrorCodes } from "@api/exceptions/BaseException";

describe("NetworkException", () => {
    test("throw lança erro 'NetworkException'", () => {
        const networkException = new NetworkException()

        expect(() => {throw networkException}).toThrow(NetworkException)
    })

    test("o lançamento do erro retorna uma mensagem de erro", () => { 
        const networkException = new NetworkException("Não foi possível conectar ao servidor.")

        expect(() => {throw networkException}).toThrow("Não foi possível conectar ao servidor.")
    })

    test("caso não seja passado nenhum parâmetro para o construtor, o erro lançado retorna uma mensagem padrão", () => { 
        const networkException = new NetworkException()

        expect(() => {throw networkException}).toThrow("Erro de conexão.")
    })

    test("código de erro corresponde à exception", () => { 
        const networkException = new NetworkException()

        expect(networkException.errorCode).toBe(TErrorCodes.ERR_NETWORK)
    })
})