// Entities
import Event from "@domain/entities/events/EventEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IEventRepository {
    findAll(): Promise<Event[]>;
    findById(id: UUID): Promise<Event | null>;
    save(event: Event): Promise<void>;
    update(event: Event): Promise<void>;
    delete(id: UUID): Promise<void>;
}