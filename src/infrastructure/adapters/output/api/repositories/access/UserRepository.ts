import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Institution from "@/src/domain/entities/locations/InstitutionEntity";
import type {
  UserDetailsAuthDTO,
  GroupDetaislAuthDTO,
} from "../DTOs/AuthDetails";
import UUID from "@/src/domain/valueObjects/UUID";
import Email from "@/src/domain/valueObjects/Email";
import Registration from "@/src/domain/valueObjects/Registration";
import { GroupsTypesEnumMapper } from "@api/mappers/GroupsTypesEnumMapper";

class UserRepository extends BaseRepository implements IUserRepository {
  me(): Promise<{
    user: User;
    groups: Group[];
    campus: Campus;
    institution: Institution;
  }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.get<UserDetailsAuthDTO>("/account/me");

      return {
        user: User.reconstruct(
          new UUID(data.id),
          data.name,
          data.photo_url,
          data.registration ? new Registration(data.registration) : null,
          new Email(data.email),
        ),
        groups: GroupsTypesEnumMapper.mapList(
          data.groups.map((element) => element.name),
        ).map((groupType) => Group.reconstruct(undefined, groupType)),
        campus: Campus.reconstruct(
          undefined,
          data.campus.name,
          data.campus.acronym,
        ),
        institution: Institution.reconstruct(
          undefined,
          data.campus.institution.name,
          data.campus.institution.acronym,
        ),
      };
    });
  }

  meGroups(): Promise<Group[]> {
    return this.handleRequest(async () => {
      const { data } =
        await this.api.get<GroupDetaislAuthDTO[]>("/account/me/groups");

      return GroupsTypesEnumMapper.mapList(
        data.map((element) => element.name),
      ).map((groupType) => Group.reconstruct(undefined, groupType));
    });
  }
}

export default UserRepository;
