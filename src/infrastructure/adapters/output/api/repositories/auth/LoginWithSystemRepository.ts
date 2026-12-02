import { type ILoginWithSystemRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import { type UserSimpleDetailsAuthDTO } from "../DTOs/AuthDetails";
import Email from "@/src/domain/valueObjects/Email";
import Group from "@/src/domain/entities/access/GroupEntity";

class LoginWithSystemRepository
  extends BaseRepository
  implements ILoginWithSystemRepository
{
  login(
    email: Email,
    password: string,
  ): Promise<{ user: User; groups: Group[] }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.post<UserSimpleDetailsAuthDTO>(
        "/token/login",
        {
          email: email.value,
          password: password,
        },
      );

      return {
        user: User.reconstruct(undefined, data.name, data.photo_url),
        groups: data.groups.map((element) => {
          return Group.reconstruct(undefined, element.name);
        }),
      };
    });
  }
}

export default LoginWithSystemRepository;
