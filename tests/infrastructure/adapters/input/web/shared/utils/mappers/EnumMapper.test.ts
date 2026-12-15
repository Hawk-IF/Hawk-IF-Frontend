import { describe, test, expect, vi } from "vitest";

import { EnumMapper } from "@web/shared/utils/mappers/EnumMapper";

describe("EnumMapper", () => {
    const statusMap: Record<string, string> = {
        free: "Livre",
        used: "Em uso",
        inaccessible: "Indisponível",
    };

    describe("map", () => {
        test("deve retornar o valor mapeado normalizando espaços e caixa baixa de rowValue", () => {
            const result = EnumMapper.map("raw", statusMap, "  FREE  ");

            expect(result).toBe("Livre");
        });

        test("deve retornar null quando value for null ou undefined", () => {
            expect(EnumMapper.map(null, statusMap, "free")).toBeNull();
            expect(EnumMapper.map(undefined, statusMap, "free")).toBeNull();
        });

        test("deve retornar null quando rowValue não existir no mapa", () => {
            const result = EnumMapper.map("raw", statusMap, "unknown");

            expect(result).toBeNull();
        });
    });

    describe("mapList", () => {
        test("deve mapear itens e filtrar resultados nulos", () => {
            const mapFn = vi.fn((item: string) => statusMap[item.toLowerCase()] ?? null);

            const result = EnumMapper.mapList(["Free", "Invalid", "USED"], mapFn);

            expect(mapFn).toHaveBeenCalledTimes(3);
            expect(result).toEqual(["Livre", "Em uso"]);
        });

        test("deve retornar null quando nenhum item for mapeado com sucesso", () => {
            const mapFn = vi.fn(() => null);

            const result = EnumMapper.mapList(["A", "B"], mapFn);

            expect(result).toBeNull();
        });

        test("deve retornar null quando a lista de entrada estiver vazia", () => {
            const mapFn = vi.fn();

            const result = EnumMapper.mapList([], mapFn);

            expect(mapFn).not.toHaveBeenCalled();
            expect(result).toBeNull();
        });
    });
});