import { describe, test, expect, beforeEach } from "vitest";

// Entities
import Room from "@/src/domain/entities/locations/RoomEntity";

// Enums
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@/src/domain/entities/enums/RoomsTypes";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeRoomData,
    makeRoomCreateArgs,
    makeRoomReconstructArgs,
} from "./RoomEntity.mock";

describe("Room", () => {
    let roomCreate: Room;
    let roomReconstruct: Room;

    beforeEach(() => {
        roomCreate = Room.create(...makeRoomCreateArgs());
        roomReconstruct = Room.reconstruct(...makeRoomReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Room", () => {
            expect(roomCreate).toBeInstanceOf(Room);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedRoomData = makeRoomData();

            expect(roomCreate.id).toBeInstanceOf(UUID);
            expect(roomCreate.created_at).toBeInstanceOf(Date);
            expect(roomCreate.updated_at).toBeInstanceOf(Date);
            expect(roomCreate.created_by).toEqual(expectedRoomData.created_by);
            expect(roomCreate.updated_by).toEqual(expectedRoomData.updated_by);
            expect(roomCreate.name).toBe(expectedRoomData.name);
            expect(roomCreate.description).toBe(expectedRoomData.description);
            expect(roomCreate.floor_id).toEqual(expectedRoomData.floor_id);
            expect(roomCreate.number).toBe(expectedRoomData.number);
            expect(roomCreate.status).toBe(expectedRoomData.status);
            expect(roomCreate.type).toBe(expectedRoomData.type);
            expect(roomCreate.capacity).toBe(expectedRoomData.capacity);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(roomCreate.created_at).toBe(roomCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Room", () => {
            expect(roomReconstruct).toBeInstanceOf(Room);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedRoomData = makeRoomData();

            expect(roomReconstruct.id).toEqual(expectedRoomData.id);
            expect(roomReconstruct.created_at).toEqual(expectedRoomData.created_at);
            expect(roomReconstruct.updated_at).toEqual(expectedRoomData.updated_at);
            expect(roomReconstruct.created_by).toEqual(expectedRoomData.created_by);
            expect(roomReconstruct.updated_by).toEqual(expectedRoomData.updated_by);
            expect(roomReconstruct.name).toBe(expectedRoomData.name);
            expect(roomReconstruct.description).toBe(expectedRoomData.description);
            expect(roomReconstruct.floor_id).toEqual(expectedRoomData.floor_id);
            expect(roomReconstruct.number).toBe(expectedRoomData.number);
            expect(roomReconstruct.status).toBe(expectedRoomData.status);
            expect(roomReconstruct.type).toBe(expectedRoomData.type);
            expect(roomReconstruct.capacity).toBe(expectedRoomData.capacity);
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = "Laboratório de Informática";

            const room = Room.create(
                ...makeRoomCreateArgs({ name })
            );

            expect(room.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                Room.create(...makeRoomCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                Room.create(
                    ...makeRoomCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        name: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("description", () => {
        test("deve definir description durante a criação da entidade", () => {
            const description = "Laboratório de Informática para teste de mock";

            const room = Room.create(
                ...makeRoomCreateArgs({ description })
            );

            expect(room.description).toBe(description);
        });

        test("deve lançar ValidatorException quando description for undefined", () => {
            expect(() => {
                Room.create(...makeRoomCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    description: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });
    });

    describe("floor_id", () => {
        test("deve definir floor_id durante a criação da entidade", () => {
            const floor_id = new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479");

            const room = Room.create(
                ...makeRoomCreateArgs({ floor_id })
            );

            expect(room.floor_id).toBe(floor_id);
        });

        test("deve lançar ValidatorException quando floor_id for undefined", () => {
            expect(() => {
                Room.create(...makeRoomCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    floor_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando floor_id for null", () => {
            expect(() => {
                Room.create(
                    ...makeRoomCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        floor_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("number", () => {
        test("deve definir number durante a criação da entidade", () => {
            const number = 101;

            const room = Room.create(
                ...makeRoomCreateArgs({ number })
            );

            expect(room.number).toBe(number);
        });

        test("deve lançar ValidatorException quando number for undefined", () => {
            expect(() => {
                Room.create(...makeRoomCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    number: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando number for null", () => {
            expect(() => {
                Room.create(
                    ...makeRoomCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        number: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("status", () => {
        test("deve definir status durante a criação da entidade", () => {
            const status = RoomsStatus.FREE;

            const room = Room.create(
                ...makeRoomCreateArgs({ status })
            );

            expect(room.status).toBe(status);
        });

        test("deve definir como padrão o valor INACCESSIBLE", () => {
            const room = Room.create(
                ...makeRoomCreateArgs({ status: undefined })
            );

            expect(room.status).toBe(RoomsStatus.INACCESSIBLE);
        });
    });

    describe("type", () => {
        test("deve definir type durante a criação da entidade", () => {
            const type = RoomsTypes.LABORATORY;

            const room = Room.create(
                ...makeRoomCreateArgs({ type })
            );

            expect(room.type).toBe(type);
        });

        test("deve definir como padrão o valor CLASSROOM", () => {
            const room = Room.create(
                ...makeRoomCreateArgs({ type: undefined })
            );

            expect(room.type).toBe(RoomsTypes.CLASSROOM);
        });
    });

    describe("capacity", () => {
        test("deve definir capacity durante a criação da entidade", () => {
            const capacity = 30;

            const room = Room.create(
                ...makeRoomCreateArgs({ capacity })
            );

            expect(room.capacity).toBe(capacity);
        });

        test("deve lançar ValidatorException quando capacity for undefined", () => {
            expect(() => {
                Room.create(...makeRoomCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    capacity: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve aceitar null em capacity durante a criação da entidade", () => {
            const room = Room.create(
                ...makeRoomCreateArgs({ capacity: null })
            );

            expect(room.capacity).toBeNull();
        });
    });
});
