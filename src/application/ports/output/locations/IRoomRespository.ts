// Entities
import Room from "@domain/entities/locations/RoomEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IRoomRepository {
    findAll(): Promise<Room[]>;
    findById(id: UUID): Promise<Room | null>;
    save(room: Room): Promise<void>;
    update(room: Room): Promise<void>;
    delete(id: UUID): Promise<void>;
}