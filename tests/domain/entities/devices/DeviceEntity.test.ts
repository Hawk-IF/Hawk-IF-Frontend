import { describe, test, expect, beforeEach } from "vitest";

// Entities
import Device from "@/src/domain/entities/devices/DeviceEntity";

// Enums
import { DevicesTypes } from "@/src/domain/entities/enums/DevicesTypes";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import UUID from "@/src/domain/valueObjects/UUID";

// Mocks
import {
    makeDeviceData,
    makeDeviceCreateArgs,
    makeDeviceReconstructArgs
} from "./DeviceEntity.mock";

describe("Device", () => {
    let deviceCreate: Device;
    let deviceReconstruct: Device;

    beforeEach(() => {
        deviceCreate = Device.create(...makeDeviceCreateArgs());
        deviceReconstruct = Device.reconstruct(...makeDeviceReconstructArgs());
    });

    describe("create", () => {
        test("deve criar uma instância de Device", () => {
            expect(deviceCreate).toBeInstanceOf(Device);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedDeviceData = makeDeviceData();

            expect(deviceCreate.id).toBeInstanceOf(UUID);
            expect(deviceCreate.created_at).toBeInstanceOf(Date);
            expect(deviceCreate.updated_at).toBeInstanceOf(Date);
            expect(deviceCreate.created_by).toEqual(expectedDeviceData.created_by);
            expect(deviceCreate.updated_by).toEqual(expectedDeviceData.updated_by);
            expect(deviceCreate.name).toBe(expectedDeviceData.name);
            expect(deviceCreate.ip).toBe(expectedDeviceData.ip);
            expect(deviceCreate.mask).toBe(expectedDeviceData.mask);
            expect(deviceCreate.room_id).toEqual(expectedDeviceData.room_id);
            expect(deviceCreate.type).toBe(expectedDeviceData.type);
        });

        test("deve inicializar created_at e updated_at com a mesma instância de Date", () => {
            expect(deviceCreate.created_at).toBe(deviceCreate.updated_at);
        });
    });

    describe("reconstruct", () => {
        test("deve reconstruir uma instância de Device", () => {
            expect(deviceReconstruct).toBeInstanceOf(Device);
        });

        test("deve inicializar todos os atributos", () => {
            const expectedDeviceData = makeDeviceData();

            expect(deviceReconstruct.id).toEqual(expectedDeviceData.id);
            expect(deviceReconstruct.created_at).toEqual(expectedDeviceData.created_at);
            expect(deviceReconstruct.updated_at).toEqual(expectedDeviceData.updated_at);
            expect(deviceReconstruct.created_by).toEqual(expectedDeviceData.created_by);
            expect(deviceReconstruct.updated_by).toEqual(expectedDeviceData.updated_by);
            expect(deviceReconstruct.name).toBe(expectedDeviceData.name);
            expect(deviceReconstruct.ip).toBe(expectedDeviceData.ip);
            expect(deviceReconstruct.mask).toBe(expectedDeviceData.mask);
            expect(deviceReconstruct.room_id).toEqual(expectedDeviceData.room_id);
            expect(deviceReconstruct.type).toBe(expectedDeviceData.type);
        });
    });

    describe("name", () => {
        test("deve definir name durante a criação da entidade", () => {
            const name = "Sensor de Presença";

            const device = Device.create(
                ...makeDeviceCreateArgs({ name })
            );

            expect(device.name).toBe(name);
        });

        test("deve lançar ValidatorException quando name for undefined", () => {
            expect(() => {
                Device.create(...makeDeviceCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    name: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando name for null", () => {
            expect(() => {
                Device.create(
                    ...makeDeviceCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        name: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("ip", () => {
        test("deve definir ip durante a criação da entidade", () => {
            const ip = "192.168.0.100";

            const device = Device.create(
                ...makeDeviceCreateArgs({ ip })
            );

            expect(device.ip).toBe(ip);
        });

        test("deve lançar ValidatorException quando ip for undefined", () => {
            expect(() => {
                Device.create(...makeDeviceCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    ip: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando ip for null", () => {
            expect(() => {
                Device.create(
                    ...makeDeviceCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        ip: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("mask", () => {
        test("deve definir mask durante a criação da entidade", () => {
            const mask = "255.255.255.0";

            const device = Device.create(
                ...makeDeviceCreateArgs({ mask })
            );

            expect(device.mask).toBe(mask);
        });

        test("deve lançar ValidatorException quando mask for undefined", () => {
            expect(() => {
                Device.create(...makeDeviceCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    mask: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando mask for null", () => {
            expect(() => {
                Device.create(
                    ...makeDeviceCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        mask: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("room_id", () => {
        test("deve definir room_id durante a criação da entidade", () => {
            const room_id = new UUID("f47ac10b-58cc-4372-a567-0e02b2c3d479");

            const device = Device.create(
                ...makeDeviceCreateArgs({ room_id })
            );

            expect(device.room_id).toBe(room_id);
        });

        test("deve lançar ValidatorException quando room_id for undefined", () => {
            expect(() => {
                Device.create(...makeDeviceCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    room_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve aceitar room_id como null", () => {
            const device = Device.create(
                ...makeDeviceCreateArgs({ room_id: null })
            );

            expect(device.room_id).toBeNull();
        });
    });

    describe("campus_id", () => {
        test("deve definir campus_id durante a criação da entidade", () => {
            const campus_id = new UUID("327ac09b-58cc-4372-a567-0e02b2c3d479")

            const device = Device.create(
                ...makeDeviceCreateArgs({ campus_id })
            );

            expect(device.campus_id).toBe(campus_id);
        });

        test("deve lançar ValidatorException quando campus_id for undefined", () => {
            expect(() => {
                Device.create(...makeDeviceCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    campus_id: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando campus_id for null", () => {
            expect(() => {
                Device.create(
                    ...makeDeviceCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        campus_id: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });

    describe("type", () => {
        test("deve definir type durante a criação da entidade", () => {
            const type = DevicesTypes.SENSORS;

            const device = Device.create(
                ...makeDeviceCreateArgs({ type })
            );

            expect(device.type).toBe(type);
        });

        test("deve lançar ValidatorException quando type for undefined", () => {
            expect(() => {
                Device.create(...makeDeviceCreateArgs({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    type: undefined as unknown as any
                }));
            }).toThrow(ValidatorException);
        });

        test("deve lançar ValidatorException quando type for null", () => {
            expect(() => {
                Device.create(
                    ...makeDeviceCreateArgs({
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        type: null as unknown as any,
                    })
                );
            }).toThrow(ValidatorException);
        });
    });
});
