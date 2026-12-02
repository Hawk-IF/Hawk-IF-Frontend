import { beforeEach, describe, expect, test } from "vitest";

// Entities
import Event from "@/src/domain/entities/events/EventEntity";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeEventData,
    makeEventCreateArgs,
    makeEventReconstructArgs,
} from "./EventEntity.mock";

describe("Event", () => {
    let eventCreate: Event;
    let eventReconstruct: Event;

    beforeEach(() => {
        eventCreate = Event.create(...makeEventCreateArgs());
        eventReconstruct = Event.reconstruct(...makeEventReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Event", () => {
            expect(eventCreate).toBeInstanceOf(Event);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedEventData = makeEventData();

            expect(eventCreate.id).toBeInstanceOf(UUID);
            expect(eventCreate.name).toBe(expectedEventData.name);
            expect(eventCreate.description).toBe(expectedEventData.description);
            expect(eventCreate.scheduling_id).toEqual(
                expectedEventData.scheduling_id,
            );
            expect(eventCreate.created_at).toBeInstanceOf(Date);
            expect(eventCreate.updated_at).toBeInstanceOf(Date);
            expect(eventCreate.created_by).toEqual(expectedEventData.created_by);
            expect(eventCreate.updated_by).toEqual(expectedEventData.updated_by);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(eventCreate.created_at).toBe(eventCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Event", () => {
            expect(eventReconstruct).toBeInstanceOf(Event);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedEventData = makeEventData();

            expect(eventReconstruct.id).toEqual(expectedEventData.id);
            expect(eventReconstruct.name).toBe(expectedEventData.name);
            expect(eventReconstruct.description).toBe(
                expectedEventData.description,
            );
            expect(eventReconstruct.scheduling_id).toEqual(
                expectedEventData.scheduling_id,
            );
            expect(eventReconstruct.created_at).toEqual(
                expectedEventData.created_at,
            );
            expect(eventReconstruct.updated_at).toEqual(
                expectedEventData.updated_at,
            );
            expect(eventReconstruct.created_by).toEqual(
                expectedEventData.created_by,
            );
            expect(eventReconstruct.updated_by).toEqual(
                expectedEventData.updated_by,
            );
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = "Evento de Integração";

            const event = Event.create(...makeEventCreateArgs({ name }));

            expect(event.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                Event.create(...makeEventCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                Event.create(
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    ...makeEventCreateArgs({ name: null as any }),
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("description", () => {
        test("deve definir description durante a criação da entidade", () => {
            const description = "Descrição do evento";

            const event = Event.create(
                ...makeEventCreateArgs({ description }),
            );

            expect(event.description).toBe(description);
        });

        test("deve lançar ValidatorException quando description for undefined", () => {
            expect(() => {
                Event.create(...makeEventCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    description: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve aceitar null em description durante a criação da entidade", () => {
            const event = Event.create(
                ...makeEventCreateArgs({ description: null }),
            );

            expect(event.description).toBeNull();
        });
    });

    describe("scheduling_id", () => {
        test("deve definir scheduling_id durante a criação da entidade", () => {
            const scheduling_id = new UUID(
                "f47ac10b-58cc-4372-a567-0e02b2c3d479",
            );

            const event = Event.create(
                ...makeEventCreateArgs({ scheduling_id }),
            );

            expect(event.scheduling_id).toEqual(scheduling_id);
        });

        test("deve lançar ValidatorException quando scheduling_id for undefined", () => {
            expect(() => {
                Event.create(...makeEventCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    scheduling_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando scheduling_id for null", () => {
            expect(() => {
                Event.create(
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    ...makeEventCreateArgs({ scheduling_id: null as any }),
                );
            }).toThrow(ValidatorException);
        });
    });
});
