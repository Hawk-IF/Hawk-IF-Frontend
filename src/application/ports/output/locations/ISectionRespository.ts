// Entities
import Section from "@domain/entities/locations/SectionEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface ISectionRepository {
    findAll(): Promise<Section[]>;
    findById(id: UUID): Promise<Section | null>;
    save(section: Section): Promise<void>;
    update(section: Section): Promise<void>;
    delete(id: UUID): Promise<void>;
}