// Entities
import Scheduling from "@domain/entities/schedulings/SchedulingEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ISchedulingRespository {
    findAll(): Promise<Scheduling[]>;
    findById(id: UUID): Promise<Scheduling | null>;
    save(scheduling: Scheduling): Promise<void>;
    update(scheduling: Scheduling): Promise<void>;
    delete(id: UUID): Promise<void>;
}