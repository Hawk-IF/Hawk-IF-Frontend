// Entities
import Institution from "@domain/entities/locations/InstitutionEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IInstitutionRepository {
    findAll(): Promise<Institution[]>;
    findById(id: UUID): Promise<Institution | null>;
    save(institution: Institution): Promise<void>;
    update(institution: Institution): Promise<void>;
    delete(id: UUID): Promise<void>;
}