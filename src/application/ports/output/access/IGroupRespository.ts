// Entities
import Group from "@domain/entities/access/GroupEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IGroupRespository {
    findAll(): Promise<Group[]>;
    findById(id: UUID): Promise<Group | null>;
    save(group: Group): Promise<void>;
    update(group: Group): Promise<void>;
    delete(id: UUID): Promise<void>;
}