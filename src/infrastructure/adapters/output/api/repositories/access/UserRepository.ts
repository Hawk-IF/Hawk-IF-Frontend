import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";
import { BaseRepository } from "../BaseRepository";
import User from "@/src/domain/entities/access/UserEntity";
import type {
  UserDetailsAuthDTO,
  GroupDetaislAuthDTO,
} from "../DTOs/AuthDetails";
import Group from "@/src/domain/entities/access/GroupEntity";
import UUID from "@/src/domain/valueObjects/UUID";
import Email from "@/src/domain/valueObjects/Email";

class UserRepository extends BaseRepository implements IUserRepository {
  me(): Promise<{ user: User; groups: Group[] }> {
    return this.handleRequest(async () => {
      const { data } = await this.api.get<UserDetailsAuthDTO>("/account/me");

      return {
        user: User.reconstruct(
          new UUID(data.id),
          data.name,
          data.photo_url,
          data.registration,
          new Email(data.email),
        ),
        groups: data.groups.map((element) => {
          return Group.reconstruct(undefined, element.name);
        }),
      };
    });
  }

  meGroups(): Promise<Group[]> {
    return this.handleRequest(async () => {
      const { data } =
        await this.api.get<GroupDetaislAuthDTO[]>("/account/me/groups");

      return data.map((element) => {
        return Group.reconstruct(undefined, element.name);
      });
    });
  }
}

export default UserRepository;
