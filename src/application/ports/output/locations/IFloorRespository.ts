// Entities
import Floor from "@domain/entities/locations/FloorEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IFloorRepository {
    findAll(): Promise<Floor[]>;
    findById(id: UUID): Promise<Floor | null>;
    save(floor: Floor): Promise<void>;
    update(floor: Floor): Promise<void>;
    delete(id: UUID): Promise<void>;
}