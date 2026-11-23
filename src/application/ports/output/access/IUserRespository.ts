// Entities
import User from "@domain/entities/access/UserEntity";

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IUserRepository {
    findAll(): Promise<User[]>;
    findById(id: UUID): Promise<User | null>;
    save(user: User): Promise<void>;
    update(user: User): Promise<void>;
    delete(id: UUID): Promise<void>;
}