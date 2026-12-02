import { describe, test, expect, beforeEach } from "vitest";

// Entities
import Floor from "@/src/domain/entities/locations/FloorEntity";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeFloorData,
    makeFloorCreateArgs,
    makeFloorReconstructArgs,
} from "./FloorEntity.mock";

describe("Floor", () => {
    let floorCreate: Floor;
    let floorReconstruct: Floor;

    beforeEach(() => {
        floorCreate = Floor.create(...makeFloorCreateArgs());
        floorReconstruct = Floor.reconstruct(...makeFloorReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Floor", () => {
            expect(floorCreate).toBeInstanceOf(Floor);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedFloorData = makeFloorData();

            expect(floorCreate.id).toBeInstanceOf(UUID);
            expect(floorCreate.created_at).toBeInstanceOf(Date);
            expect(floorCreate.updated_at).toBeInstanceOf(Date);
            expect(floorCreate.created_by).toEqual(expectedFloorData.created_by);
            expect(floorCreate.updated_by).toEqual(expectedFloorData.updated_by);
            expect(floorCreate.number).toBe(expectedFloorData.number);
            expect(floorCreate.section_id).toEqual(expectedFloorData.section_id);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(floorCreate.created_at).toBe(floorCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Floor", () => {
            expect(floorReconstruct).toBeInstanceOf(Floor);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedFloorData = makeFloorData();

            expect(floorReconstruct.id).toEqual(expectedFloorData.id);
            expect(floorReconstruct.created_at).toEqual(expectedFloorData.created_at);
            expect(floorReconstruct.updated_at).toEqual(expectedFloorData.updated_at);
            expect(floorReconstruct.created_by).toEqual(expectedFloorData.created_by);
            expect(floorReconstruct.updated_by).toEqual(expectedFloorData.updated_by);
            expect(floorReconstruct.number).toBe(expectedFloorData.number);
            expect(floorReconstruct.section_id).toEqual(expectedFloorData.section_id);
        });
    });

    describe("number", () => {
        test("deve definir number durante a criação da entidade", () => {
            const number = 2;

            const floor = Floor.create(
                ...makeFloorCreateArgs({ number })
            );

            expect(floor.number).toBe(number);
        });

        test("deve lançar ValidatorException quando number for undefined", () => {
            expect(() => {
                Floor.create(...makeFloorCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    number: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });
    });

    describe("section_id", () => {
        test("deve definir section_id durante a criação da entidade", () => {
            const section_id = new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479");

            const floor = Floor.create(
                ...makeFloorCreateArgs({ section_id })
            );

            expect(floor.section_id).toBe(section_id);
        });

        test("deve lançar ValidatorException quando section_id for undefined", () => {
            expect(() => {
                Floor.create(...makeFloorCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    section_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando section_id for null", () => {
            expect(() => {
                Floor.create(
                    ...makeFloorCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        section_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });
});
