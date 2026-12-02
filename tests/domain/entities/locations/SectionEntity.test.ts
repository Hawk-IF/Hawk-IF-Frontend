import { describe, test, expect, beforeEach } from "vitest";

// Entities
import Section from "@/src/domain/entities/locations/SectionEntity";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeSectionData,
    makeSectionCreateArgs,
    makeSectionReconstructArgs,
} from "./SectionEntity.mock";

describe("Section", () => {
    let sectionCreate: Section;
    let sectionReconstruct: Section;

    beforeEach(() => {
        sectionCreate = Section.create(...makeSectionCreateArgs());
        sectionReconstruct = Section.reconstruct(...makeSectionReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Section", () => {
            expect(sectionCreate).toBeInstanceOf(Section);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedSectionData = makeSectionData();

            expect(sectionCreate.id).toBeInstanceOf(UUID);
            expect(sectionCreate.created_at).toBeInstanceOf(Date);
            expect(sectionCreate.updated_at).toBeInstanceOf(Date);
            expect(sectionCreate.created_by).toEqual(expectedSectionData.created_by);
            expect(sectionCreate.updated_by).toEqual(expectedSectionData.updated_by);
            expect(sectionCreate.name).toBe(expectedSectionData.name);
            expect(sectionCreate.campus_id).toEqual(expectedSectionData.campus_id);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(sectionCreate.created_at).toBe(sectionCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Section", () => {
            expect(sectionReconstruct).toBeInstanceOf(Section);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedSectionData = makeSectionData();

            expect(sectionReconstruct.id).toEqual(expectedSectionData.id);
            expect(sectionReconstruct.created_at).toEqual(expectedSectionData.created_at);
            expect(sectionReconstruct.updated_at).toEqual(expectedSectionData.updated_at);
            expect(sectionReconstruct.created_by).toEqual(expectedSectionData.created_by);
            expect(sectionReconstruct.updated_by).toEqual(expectedSectionData.updated_by);
            expect(sectionReconstruct.name).toBe(expectedSectionData.name);
            expect(sectionReconstruct.campus_id).toEqual(expectedSectionData.campus_id);
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = "Bloco Administrativo";

            const section = Section.create(
                ...makeSectionCreateArgs({ name })
            );

            expect(section.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                Section.create(...makeSectionCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                Section.create(
                    ...makeSectionCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        name: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("campus_id", () => {
        test("deve definir campus_id durante a criação da entidade", () => {
            const campus_id = new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479");

            const section = Section.create(
                ...makeSectionCreateArgs({ campus_id })
            );

            expect(section.campus_id).toBe(campus_id);
        });

        test("deve lançar ValidatorException quando campus_id for undefined", () => {
            expect(() => {
                Section.create(...makeSectionCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    campus_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando campus_id for null", () => {
            expect(() => {
                Section.create(
                    ...makeSectionCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        campus_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });
});
