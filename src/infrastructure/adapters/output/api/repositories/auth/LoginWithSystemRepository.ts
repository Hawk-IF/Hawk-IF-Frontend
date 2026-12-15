import { type ILoginWithSystemRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import { type UserSimpleDetailsAuthDTO } from "../DTOs/AuthDetails";
import Email from "@/src/domain/valueObjects/Email";
import Registration from "@/src/domain/valueObjects/Registration";
import Group from "@/src/domain/entities/access/GroupEntity";
import { GroupsTypesEnumMapper } from "@api/mappers/GroupsTypesEnumMapper";

class LoginWithSystemRepository
  extends BaseRepository
  implements ILoginWithSystemRepository
{
  login(
    identifier: Email | Registration,
    password: string,
  ): Promise<{ user: User; groups: Group[] }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.post<UserSimpleDetailsAuthDTO>(
        "/token/access",
        {
          identify: identifier.value,
          password: password,
        },
      );

      return {
        user: User.reconstruct(
          undefined,
          data.name,
          data.photo_url,
          undefined,
          new Email(data.email),
        ),
        groups: GroupsTypesEnumMapper.mapList(
          data.groups.map((element) => element.name),
        ).map((groupType) => Group.reconstruct(undefined, groupType)),
      };
    });
  }
}

export default LoginWithSystemRepository;
