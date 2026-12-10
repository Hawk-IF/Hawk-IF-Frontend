// Entities
import User from "@/src/domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Institution from "@/src/domain/entities/locations/InstitutionEntity";

export interface IGetAuthenticatedUserUseCase {
  execute(): Promise<{
    user: User;
    groups: Group[];
    campus: Campus;
    institution: Institution;
  }>;
}

export interface IGetGroupsOfAuthenticatedUserUseCase {
  execute(): Promise<Group[]>;
}
