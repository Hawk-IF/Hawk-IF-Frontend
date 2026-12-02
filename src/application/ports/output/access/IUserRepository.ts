// Entities
import User from "@domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";

export interface IUserRepository {
  me(): Promise<{ user: User; groups: Group[] }>;
  meGroups(): Promise<Group[]>;
}
