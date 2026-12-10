import { describe, expect, test } from "vitest";

import { hasGroupAccess } from "@web/shared/utils/hasGroupAccess";
import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";

describe("hasGroupAccess", () => {
    const groups = [GroupsTypes.TEACHER, GroupsTypes.STUDENT];

    test("deve permitir acesso quando allowList for *", () => {
        expect(
            hasGroupAccess(groups, "*", [GroupsTypes.TEACHER])
        ).toBe(true);
    });

    test("deve permitir acesso quando houver grupo correspondente", () => {
        expect(
            hasGroupAccess(groups, [GroupsTypes.TEACHER], [
                GroupsTypes.TEACHER,
            ])
        ).toBe(true);
    });

    test("deve negar acesso quando não houver grupo correspondente", () => {
        expect(
            hasGroupAccess(groups, [GroupsTypes.VISITOR], "*")
        ).toBe(false);
    });

    test("deve negar acesso quando houver grupo bloqueado", () => {
        expect(
            hasGroupAccess(groups, undefined, [GroupsTypes.TEACHER])
        ).toBe(false);
    });

    test("deve permitir acesso quando não houver grupo bloqueado", () => {
        expect(
            hasGroupAccess(groups, undefined, [GroupsTypes.VISITOR])
        ).toBe(true);
    });

    test("deve permitir acesso quando allowList e blockList não forem informados", () => {
        expect(hasGroupAccess(groups)).toBe(true);
    });
});
