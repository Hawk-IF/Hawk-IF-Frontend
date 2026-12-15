import { describe, test, expect, vi } from "vitest";

import { EnumMapper } from "@api/mappers/EnumMapper";

type StatusLabel = "Livre" | "Em uso" | "Indisponível";

describe("EnumMapper", () => {
    const statusMap: Record<string, StatusLabel> = {
        free: "Livre",
        used: "Em uso",
        inaccessible: "Indisponível",
    };

    describe("map", () => {
        test("deve retornar o valor tipado normalizando espaços e caixa baixa", () => {
            const result = EnumMapper.map<StatusLabel>("  FREE  ", statusMap);

            expect(result).toBe("Livre");
        });

        test("deve retornar null quando value for null ou undefined", () => {
            expect(EnumMapper.map<StatusLabel>(null, statusMap)).toBeNull();
            expect(EnumMapper.map<StatusLabel>(undefined, statusMap)).toBeNull();
        });

        test("deve retornar null quando a chave não existir no mapa", () => {
            const result = EnumMapper.map<StatusLabel>("unknown", statusMap);

            expect(result).toBeNull();
        });
    });

    describe("mapList", () => {
        test("deve mapear itens e filtrar resultados nulos", () => {
            const mapFn = vi.fn(
                (item: unknown): StatusLabel | null =>
                    statusMap[String(item).trim().toLowerCase()] ?? null,
            );

            const result = EnumMapper.mapList<StatusLabel>(
                ["Free", "Invalid", "  USED "],
                mapFn,
            );

            expect(mapFn).toHaveBeenCalledTimes(3);
            expect(result).toEqual(["Livre", "Em uso"]);
        });

        test("deve retornar [] quando nenhum item for mapeado e não houver fallback", () => {
            const mapFn = vi.fn((): StatusLabel | null => null);

            const result = EnumMapper.mapList<StatusLabel>(["A", "B"], mapFn);

            expect(result).toEqual([]);
        });

        test("deve retornar returnFallback quando nenhum item for mapeado", () => {
            const mapFn = vi.fn((): StatusLabel | null => null);
            const fallback: StatusLabel[] = ["Indisponível"];

            const result = EnumMapper.mapList<StatusLabel>(
                ["A", "B"],
                mapFn,
                fallback,
            );

            expect(result).toEqual(fallback);
        });

        test("deve retornar returnFallback ou [] quando values não for um array", () => {
            const mapFn = vi.fn((): StatusLabel | null => null);
            const fallback: StatusLabel[] = ["Livre"];

            expect(
                EnumMapper.mapList<StatusLabel>(
                    null as unknown as unknown[],
                    mapFn,
                    fallback,
                ),
            ).toEqual(fallback);

            expect(
                EnumMapper.mapList<StatusLabel>(undefined as unknown as unknown[], mapFn),
            ).toEqual([]);
        });
    });
});