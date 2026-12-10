import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import { type UserSimpleDetailsAuthDTO } from "../DTOs/AuthDetails";
import Group from "@/src/domain/entities/access/GroupEntity";
import { GroupsTypesEnumMapper } from "@api/mappers/GroupsTypesEnumMapper";

class LoginWithSuapRepository
  extends BaseRepository
  implements ILoginWithSuapRepository
{
  login(accessCode: string): Promise<{ user: User; groups: Group[] }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.post<UserSimpleDetailsAuthDTO>(
        "/token/login",
        {
          accessCode: accessCode,
        },
      );

      return {
        user: User.reconstruct(undefined, data.name, data.photo_url),
        groups: GroupsTypesEnumMapper.mapList(
          data.groups.map((element) => element.name),
        ).map((groupType) => Group.reconstruct(undefined, groupType)),
      };
    });
  }
}

export default LoginWithSuapRepository;
