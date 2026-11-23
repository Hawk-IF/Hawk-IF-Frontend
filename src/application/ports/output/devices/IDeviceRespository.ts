// Entities
import Device from "@domain/entities/devices/DeviceEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IDeviceRepository {
    findAll(): Promise<Device[]>;
    findById(id: UUID): Promise<Device | null>;
    save(device: Device): Promise<void>;
    update(device: Device): Promise<void>;
    delete(id: UUID): Promise<void>;
}