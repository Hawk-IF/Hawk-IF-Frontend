import { type ILoginWithDevelopmentRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import { type UserSimpleDetailsAuthDTO } from "../DTOs/AuthDetails";
import Email from "@/src/domain/valueObjects/Email";
import Group from "@/src/domain/entities/access/GroupEntity";
import { GroupsTypesEnumMapper } from "@api/mappers/GroupsTypesEnumMapper";

class LoginWithDevelopmentRepository
  extends BaseRepository
  implements ILoginWithDevelopmentRepository
{
  login(email: Email): Promise<{ user: User; groups: Group[] }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.post<UserSimpleDetailsAuthDTO>(
        "/token/login-any-user",
        {
          email: email.value,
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

export default LoginWithDevelopmentRepository;
