// Entities
import UserGroup from "@domain/entities/access/UserGroupEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IUserGroupRepository {
    findAll(): Promise<UserGroup[]>;
    findById(id: UUID): Promise<UserGroup | null>;
    save(userGroup: UserGroup): Promise<void>;
    update(userGroup: UserGroup): Promise<void>;
    delete(id: UUID): Promise<void>;
}