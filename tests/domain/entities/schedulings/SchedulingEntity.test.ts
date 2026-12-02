import { beforeEach, describe, expect, test } from "vitest";

// Entities
import Scheduling from "@/src/domain/entities/schedulings/SchedulingEntity";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeSchedulingCreateArgs,
    makeSchedulingReconstructArgs,
} from "./SchedulingEntity.mock";

describe("Scheduling", () => {
    let schedulingCreate: Scheduling;
    let schedulingReconstruct: Scheduling;

    beforeEach(() => {
        schedulingCreate = Scheduling.create(...makeSchedulingCreateArgs());
        schedulingReconstruct = Scheduling.reconstruct(
            ...makeSchedulingReconstructArgs()
        );
    });

    describe("create", () => {
        test("deve criar uma instância de Scheduling", () => {
            expect(schedulingCreate).toBeInstanceOf(Scheduling);
        });

        test("deve inicializar todos os atributos", () => {
            expect(schedulingCreate.id).toBeInstanceOf(UUID);
            expect(schedulingCreate.user_id).toEqual(
                new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479")
            );
            expect(schedulingCreate.room_id).toEqual(
                new UUID("7b791d45-9d81-416d-afb4-87eefe075f4f")
            );
            expect(schedulingCreate.start_at).toEqual(
                new Date("2026-11-18T10:00:00.000Z")
            );
            expect(schedulingCreate.finished_at).toEqual(
                new Date("2026-11-18T11:00:00.000Z")
            );
            expect(schedulingCreate.created_at).toBeInstanceOf(Date);
            expect(schedulingCreate.updated_at).toBeInstanceOf(Date);
            expect(schedulingCreate.created_by).toBeNull();
            expect(schedulingCreate.updated_by).toBeNull();
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(schedulingCreate.created_at).toBe(
                schedulingCreate.updated_at
            );
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Scheduling", () => {
            expect(schedulingReconstruct).toBeInstanceOf(Scheduling);
        });

        test("deve inicializar todos os atributos", () => {
            expect(schedulingReconstruct.id).toEqual(
                new UUID("6b791d45-9d81-416d-afb4-87eefe075f4f")
            );
            expect(schedulingReconstruct.user_id).toEqual(
                new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479")
            );
            expect(schedulingReconstruct.room_id).toEqual(
                new UUID("7b791d45-9d81-416d-afb4-87eefe075f4f")
            );
            expect(schedulingReconstruct.start_at).toEqual(
                new Date("2026-11-18T10:00:00.000Z")
            );
            expect(schedulingReconstruct.finished_at).toEqual(
                new Date("2026-11-18T11:00:00.000Z")
            );
            expect(schedulingReconstruct.created_at).toEqual(
                new Date("2026-11-17T10:00:00.000Z")
            );
            expect(schedulingReconstruct.updated_at).toEqual(
                new Date("2026-11-17T10:00:00.000Z")
            );
            expect(schedulingReconstruct.created_by).toBeNull();
            expect(schedulingReconstruct.updated_by).toBeNull();
        });
    });

    describe("user_id", () => {
        test("deve definir user_id durante a criação da entidade", () => {
            const user_id = new UUID("a47ac10b-58cc-4372-a567-0e02b2c3d479");

            const scheduling = Scheduling.create(
                ...makeSchedulingCreateArgs({ user_id })
            );

            expect(scheduling.user_id).toBe(user_id);
        });

        test("deve lançar ValidatorException quando user_id for undefined", () => {
            expect(() => {
                Scheduling.create(...makeSchedulingCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    user_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando user_id for null", () => {
            expect(() => {
                Scheduling.create(
                    ...makeSchedulingCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        user_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("room_id", () => {
        test("deve definir room_id durante a criação da entidade", () => {
            const room_id = new UUID("b47ac10b-58cc-4372-a567-0e02b2c3d479");

            const scheduling = Scheduling.create(
                ...makeSchedulingCreateArgs({ room_id })
            );

            expect(scheduling.room_id).toBe(room_id);
        });

        test("deve lançar ValidatorException quando room_id for undefined", () => {
            expect(() => {
                Scheduling.create(...makeSchedulingCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    room_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando room_id for null", () => {
            expect(() => {
                Scheduling.create(
                    ...makeSchedulingCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        room_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("schedule", () => {
        test("deve definir start_at e finished_at", () => {
            const start_at = new Date("2026-11-19T10:00:00.000Z");
            const finished_at = new Date("2026-11-19T12:00:00.000Z");

            schedulingCreate.schedule(start_at, finished_at);

            expect(schedulingCreate.start_at).toBe(start_at);
            expect(schedulingCreate.finished_at).toBe(finished_at);
        });

        test("deve lançar ValidatorException quando start_at for undefined", () => {
            expect(() => {
                Scheduling.create(...makeSchedulingCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    start_at: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando start_at for null", () => {
            expect(() => {
                schedulingCreate.schedule(
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    null as unknown as any,
                    new Date("2026-11-19T12:00:00.000Z")
                );
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando finished_at for undefined", () => {
            expect(() => {
                Scheduling.create(...makeSchedulingCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    finished_at: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando finished_at for null", () => {
            expect(() => {
                schedulingCreate.schedule(
                    new Date("2026-11-19T10:00:00.000Z"),
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    null as unknown as any
                );
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando finished_at for igual a start_at", () => {
            const date = new Date("2026-11-19T10:00:00.000Z");

            expect(() => {
                schedulingCreate.schedule(date, date);
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando finished_at for anterior a start_at", () => {
            expect(() => {
                schedulingCreate.schedule(
                    new Date("2026-11-19T11:00:00.000Z"),
                    new Date("2026-11-19T10:00:00.000Z")
                );
            }).toThrow(ValidatorException);
        });

        test("não deve alterar as datas quando o período informado for inválido", () => {
            const previousStartAt = schedulingCreate.start_at;
            const previousFinishedAt = schedulingCreate.finished_at;

            expect(() => {
                schedulingCreate.schedule(
                    new Date("2026-11-19T12:00:00.000Z"),
                    new Date("2026-11-19T11:00:00.000Z")
                );
            }).toThrow(ValidatorException);

            expect(schedulingCreate.start_at).toBe(previousStartAt);
            expect(schedulingCreate.finished_at).toBe(previousFinishedAt);
        });
    });
});