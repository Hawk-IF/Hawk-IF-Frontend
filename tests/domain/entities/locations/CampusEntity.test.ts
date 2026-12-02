import { describe, test, expect, beforeEach } from "vitest";

// Entities
import Campus from "@/src/domain/entities/locations/CampusEntity";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeCampusData,
    makeCampusCreateArgs,
    makeCampusReconstructArgs,
} from "./CampusEntity.mock";

describe("Campus", () => {
    let campusCreate: Campus;
    let campusReconstruct: Campus;

    beforeEach(() => {
        campusCreate = Campus.create(...makeCampusCreateArgs());
        campusReconstruct = Campus.reconstruct(...makeCampusReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Campus", () => {
            expect(campusCreate).toBeInstanceOf(Campus);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedCampusData = makeCampusData();

            expect(campusCreate.id).toBeInstanceOf(UUID);
            expect(campusCreate.created_at).toBeInstanceOf(Date);
            expect(campusCreate.updated_at).toBeInstanceOf(Date);
            expect(campusCreate.created_by).toEqual(expectedCampusData.created_by);
            expect(campusCreate.updated_by).toEqual(expectedCampusData.updated_by);
            expect(campusCreate.name).toBe(expectedCampusData.name);
            expect(campusCreate.acronym).toBe(expectedCampusData.acronym);
            expect(campusCreate.institution_id).toEqual(expectedCampusData.institution_id);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(campusCreate.created_at).toBe(campusCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Campus", () => {
            expect(campusReconstruct).toBeInstanceOf(Campus);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedCampusData = makeCampusData();

            expect(campusReconstruct.id).toEqual(expectedCampusData.id);
            expect(campusReconstruct.created_at).toEqual(expectedCampusData.created_at);
            expect(campusReconstruct.updated_at).toEqual(expectedCampusData.updated_at);
            expect(campusReconstruct.created_by).toEqual(expectedCampusData.created_by);
            expect(campusReconstruct.updated_by).toEqual(expectedCampusData.updated_by);
            expect(campusReconstruct.name).toBe(expectedCampusData.name);
            expect(campusReconstruct.acronym).toBe(expectedCampusData.acronym);
            expect(campusReconstruct.institution_id).toEqual(expectedCampusData.institution_id);
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = "Campus Central";

            const campus = Campus.create(
                ...makeCampusCreateArgs({ name })
            );

            expect(campus.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                Campus.create(...makeCampusCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                Campus.create(
                    ...makeCampusCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        name: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("acronym", () => {
        test("deve definir acronym durante a criação da entidade", () => {
            const acronym = "CC";

            const campus = Campus.create(
                ...makeCampusCreateArgs({ acronym })
            );

            expect(campus.acronym).toBe(acronym);
        });

        test("deve lançar ValidatorException quando acronym for undefined", () => {
            expect(() => {
                Campus.create(...makeCampusCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    acronym: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando acronym for null", () => {
            expect(() => {
                Campus.create(
                    ...makeCampusCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        acronym: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("institution_id", () => {
        test("deve definir institution_id durante a criação da entidade", () => {
            const institution_id = new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479");

            const campus = Campus.create(
                ...makeCampusCreateArgs({ institution_id })
            );

            expect(campus.institution_id).toBe(institution_id);
        });

        test("deve lançar ValidatorException quando institution_id for undefined", () => {
            expect(() => {
                Campus.create(...makeCampusCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    institution_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando institution_id for null", () => {
            expect(() => {
                Campus.create(
                    ...makeCampusCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        institution_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });
});
