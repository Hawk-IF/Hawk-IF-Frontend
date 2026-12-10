import { describe, expect, test } from "vitest";

import { GroupsTypesEnumMapper } from "@web/shared/utils/mappers/GroupsTypesEnumMapper";
import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";
import Group from "@/src/domain/entities/access/GroupEntity";

describe("GroupsTypesEnumMapper", () => {
    describe("map", () => {
        test.each([
            [GroupsTypes.INSTITUTION_COORDINATOR, "Coordenador Institucional"],
            [GroupsTypes.COORDINATOR, "Coordenador"],
            [GroupsTypes.COADS, "Coades"],
            [GroupsTypes.TEACHER, "Professor"],
            [GroupsTypes.STUDENT, "Estudante"],
            [GroupsTypes.VISITOR, "Visitante"],
        ])("deve mapear %s para %s", (value, expected) => {
            expect(GroupsTypesEnumMapper.map(value)).toBe(expected);
        });

        test("deve mapear uma instância de Group", () => {
            const group = Group.reconstruct(undefined, GroupsTypes.TEACHER);

            expect(GroupsTypesEnumMapper.map(group)).toBe("Professor");
        });

        test("deve ignorar espaços e diferenças entre maiúsculas e minúsculas", () => {
            expect(GroupsTypesEnumMapper.map("  TEACHER  ")).toBe("Professor");
        });

        test.each([null, undefined])(
            "deve retornar null quando o valor for %s",
            (value) => {
                expect(GroupsTypesEnumMapper.map(value)).toBeNull();
            }
        );

        test("deve retornar null para um valor desconhecido", () => {
            expect(GroupsTypesEnumMapper.map("unknown")).toBeNull();
        });
    });

    describe("mapList", () => {
        test("deve mapear uma lista de grupos", () => {
            expect(
                GroupsTypesEnumMapper.mapList([
                    GroupsTypes.TEACHER,
                    GroupsTypes.STUDENT,
                    GroupsTypes.VISITOR,
                ])
            ).toEqual(["Professor", "Estudante", "Visitante"]);
        });

        test("deve mapear uma lista de instâncias de Group", () => {
            const groups = [
                Group.reconstruct(undefined, GroupsTypes.TEACHER),
                Group.reconstruct(undefined, GroupsTypes.STUDENT),
            ];

            expect(GroupsTypesEnumMapper.mapList(groups)).toEqual([
                "Professor",
                "Estudante",
            ]);
        });

        test("deve ignorar valores inválidos", () => {
            expect(
                GroupsTypesEnumMapper.mapList([
                    GroupsTypes.TEACHER,
                    "unknown",
                    null,
                    GroupsTypes.STUDENT,
                ])
            ).toEqual(["Professor", "Estudante"]);
        });

        test("deve retornar null quando nenhum valor puder ser mapeado", () => {
            expect(
                GroupsTypesEnumMapper.mapList(["unknown", null, undefined])
            ).toBeNull();
        });

        test("deve retornar null para uma lista vazia", () => {
            expect(GroupsTypesEnumMapper.mapList([])).toBeNull();
        });
    });
});
