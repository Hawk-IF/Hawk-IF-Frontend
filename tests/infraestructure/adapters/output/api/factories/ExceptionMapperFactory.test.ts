import { describe, test, expect, vi } from "vitest";
import ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";
import { type IExceptionMapper } from "@api/mappers/IExceptionMapper";

describe("ExceptionMapperFactory", () => {
    test("deve delegar o mapeamento para o primeiro mapper que suportar o erro", () => {
        const mappedError = new Error("Erro mapeado");

        const unsupportedMapper: IExceptionMapper = {
            supports: vi.fn().mockReturnValue(false),
            map: vi.fn(),
        };

        const supportedMapper: IExceptionMapper = {
            supports: vi.fn().mockReturnValue(true),
            map: vi.fn().mockReturnValue(mappedError),
        };

        const secondSupportedMapper: IExceptionMapper = {
            supports: vi.fn().mockReturnValue(true),
            map: vi.fn(),
        };

        const factory = new ExceptionMapperFactory([
            unsupportedMapper,
            supportedMapper,
            secondSupportedMapper,
        ]);

        const originalError = new Error("Erro original");
        const result = factory.create(originalError);

        expect(result).toBe(mappedError);
        expect(unsupportedMapper.map).not.toHaveBeenCalled();
        expect(supportedMapper.map).toHaveBeenCalledWith(originalError);
        expect(secondSupportedMapper.supports).not.toHaveBeenCalled();
    });

    test("deve retornar o próprio erro sem alterações quando nenhum mapper suportar e ele for uma instância de Error", () => {
        const mapper: IExceptionMapper = {
            supports: vi.fn().mockReturnValue(false),
            map: vi.fn(),
        };

        const factory = new ExceptionMapperFactory([mapper]);
        const originalError = new Error("Erro de domínio não mapeado");

        const result = factory.create(originalError);

        expect(result).toBe(originalError);
        expect(mapper.map).not.toHaveBeenCalled();
    });

    test("deve retornar um Error genérico com cause quando nenhum mapper suportar e o valor não for instância de Error", () => {
        const factory = new ExceptionMapperFactory([]);
        const unknownFailure = { reason: "Falha desconhecida" };

        const result = factory.create(unknownFailure);

        expect(result).toBeInstanceOf(Error);
        expect(result.message).toBe("Ocorreu um erro inesperado.");
        expect(result.cause).toBe(unknownFailure);
    });
});
