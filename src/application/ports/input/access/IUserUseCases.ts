// Entities
import User from "@/src/domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";

export interface IGetAuthenticatedUserUseCase {
  execute(): Promise<{ user: User; groups: Group[] }>;
}

export interface IGetGroupsOfAuthenticatedUserUseCase {
  execute(): Promise<Group[]>;
}
