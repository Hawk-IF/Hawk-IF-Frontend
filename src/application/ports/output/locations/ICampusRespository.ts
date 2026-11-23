// Entities
import Campus from "@domain/entities/locations/CampusEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ICampusRepository {
    findAll(): Promise<Campus[]>;
    findById(id: UUID): Promise<Campus | null>;
    save(campus: Campus): Promise<void>;
    update(campus: Campus): Promise<void>;
    delete(id: UUID): Promise<void>;
}