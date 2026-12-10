// Entities
import User from "@domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";
import type Institution from "@/src/domain/entities/locations/InstitutionEntity";

export interface IUserRepository {
  me(): Promise<{
    user: User;
    groups: Group[];
    campus: Campus;
    institution: Institution;
  }>;
  meGroups(): Promise<Group[]>;
}
