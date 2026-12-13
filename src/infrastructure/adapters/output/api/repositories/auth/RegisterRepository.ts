import { type IRegisterRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import { type UserSimpleDetailsAuthDTO } from "../DTOs/AuthDetails";
import UUID from "@/src/domain/valueObjects/UUID";
import Email from "@/src/domain/valueObjects/Email";
import Group from "@/src/domain/entities/access/GroupEntity";
import { GroupsTypesEnumMapper } from "@api//mappers/GroupsTypesEnumMapper";

class RegisterRepository extends BaseRepository implements IRegisterRepository {
  register(
    name: string,
    email: Email,
    password: string,
    campus_id: UUID,
  ): Promise<{ user: User; groups: Group[] }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.post<UserSimpleDetailsAuthDTO>(
        "/account/register",
        {
          name: name,
          email: email.value,
          password: password,
          campus_id: campus_id.value,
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

export default RegisterRepository;
