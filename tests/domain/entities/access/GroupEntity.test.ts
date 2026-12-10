import { describe, test, expect, beforeEach } from "vitest";

// Entities
import Group from "@/src/domain/entities/access/GroupEntity";

// Enuns
import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeGroupData,
    makeGroupCreateArgs,
    makeGroupReconstructArgs
} from "./GroupEntity.mock";

describe("Group", () => {
    let groupCreate: Group;
    let groupReconstruct: Group;

    beforeEach(() => {
        groupCreate = Group.create(...makeGroupCreateArgs());
        groupReconstruct = Group.reconstruct(...makeGroupReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Group", () => {
            expect(groupCreate).toBeInstanceOf(Group);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedGroupData = makeGroupData();

            expect(groupCreate.id).toBeInstanceOf(UUID);
            expect(groupCreate.created_at).toBeInstanceOf(Date);
            expect(groupCreate.updated_at).toBeInstanceOf(Date);
            expect(groupCreate.created_by).toEqual(expectedGroupData.created_by);
            expect(groupCreate.updated_by).toEqual(expectedGroupData.updated_by);
            expect(groupCreate.name).toBe(expectedGroupData.name);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(groupCreate.created_at).toBe(groupCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Group", () => {
            expect(groupReconstruct).toBeInstanceOf(Group);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedGroupData = makeGroupData();

            expect(groupReconstruct.id).toEqual(expectedGroupData.id);
            expect(groupReconstruct.created_at).toEqual(expectedGroupData.created_at);
            expect(groupReconstruct.updated_at).toEqual(expectedGroupData.updated_at);
            expect(groupReconstruct.created_by).toEqual(expectedGroupData.created_by);
            expect(groupReconstruct.updated_by).toEqual(expectedGroupData.updated_by);
            expect(groupReconstruct.name).toBe(expectedGroupData.name);
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = GroupsTypes.VISITOR;

            const group = Group.create(
                name,
                null,
                null
            );

            expect(group.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                Group.create(...makeGroupCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                Group.create(...makeGroupCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: null as unknown as any
                }));
            }).toThrow(ValidatorException);
        });
    });
});
