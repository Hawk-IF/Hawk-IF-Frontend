import { describe, test, expect } from "vitest";

import { GroupsTypesEnumMapper } from "@api/mappers/GroupsTypesEnumMapper";
import { GroupsTypes } from "@domain/entities/enums/GroupsTypes";

describe("GroupsTypesEnumMapper", () => {
    describe("map", () => {
        test("deve retornar null quando o valor for null", () => {
            expect(GroupsTypesEnumMapper.map(null)).toBeNull();
        });

        test("deve retornar null quando o valor for undefined", () => {
            expect(GroupsTypesEnumMapper.map(undefined)).toBeNull();
        });

        test("deve retornar o tipo de grupo correspondente quando o valor for válido", () => {
            expect(GroupsTypesEnumMapper.map("coordinator")).toBe(GroupsTypes.COORDINATOR);
        });

        test("deve normalizar o valor antes de realizar o mapeamento", () => {
            expect(GroupsTypesEnumMapper.map("  COORDINATOR  ")).toBe(GroupsTypes.COORDINATOR);
        });

        test("deve retornar null quando o valor não for válido", () => {
            expect(GroupsTypesEnumMapper.map("invalid_group")).toBeNull();
        });
    });

    describe("mapList", () => {
        test("deve retornar todos os tipos de grupo correspondentes quando os valores forem válidos", () => {
            const result = GroupsTypesEnumMapper.mapList([
                "coordinator",
                "teacher",
                "student",
            ]);

            expect(result).toEqual([
                GroupsTypes.COORDINATOR,
                GroupsTypes.TEACHER,
                GroupsTypes.STUDENT,
            ]);
        });

        test("deve retornar somente os tipos correspondentes quando houver valores válidos e inválidos", () => {
            const result = GroupsTypesEnumMapper.mapList([
                "coordinator",
                "invalid_group",
                "teacher",
                null,
                "student",
                undefined,
            ]);

            expect(result).toEqual([
                GroupsTypes.COORDINATOR,
                GroupsTypes.TEACHER,
                GroupsTypes.STUDENT,
            ]);
        });

        test("deve retornar VISITOR quando todos os valores forem inválidos", () => {
            const result = GroupsTypesEnumMapper.mapList([
                "invalid_group",
                null,
                undefined,
                "another_invalid_group",
            ]);

            expect(result).toEqual([GroupsTypes.VISITOR]);
        });
    });
});
