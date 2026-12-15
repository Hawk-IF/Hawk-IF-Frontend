import { describe, test, expect } from "vitest";
import { serializeRepeatedParams } from "@api/utils/serializeRepeatedParams";

describe("serializeRepeatedParams", () => {
    test("deve serializar parâmetros simples", () => {
        const result = serializeRepeatedParams({
            search: "sala",
            offset: 0,
            limit: 20,
        });

        expect(result).toBe("search=sala&offset=0&limit=20");
    });

    test("deve serializar arrays utilizando parâmetros repetidos", () => {
        const result = serializeRepeatedParams({
            status: ["FREE", "USED"],
        });

        expect(result).toBe("status=FREE&status=USED");
    });

    test("deve serializar parâmetros simples e arrays juntos", () => {
        const result = serializeRepeatedParams({
            search: "sala",
            status: ["FREE", "USED"],
            offset: 0,
        });

        expect(result).toBe(
            "search=sala&status=FREE&status=USED&offset=0",
        );
    });

    test("deve ignorar arrays vazios", () => {
        const result = serializeRepeatedParams({
            status: [],
            search: "sala",
        });

        expect(result).toBe("search=sala");
    });

    test("deve codificar caracteres especiais", () => {
        const result = serializeRepeatedParams({
            search: "sala 01",
        });

        expect(result).toBe("search=sala+01");
    });
});