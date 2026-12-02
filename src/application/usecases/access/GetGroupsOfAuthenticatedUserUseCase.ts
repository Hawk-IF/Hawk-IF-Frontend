import { type IGetGroupsOfAuthenticatedUserUseCase } from "@application/ports/input/access/IUserUseCases";

// Repositories
import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";

// Entities
import Group from "@/src/domain/entities/access/GroupEntity";

class GetGroupsOfAuthenticatedUserUseCase implements IGetGroupsOfAuthenticatedUserUseCase {
  constructor(private readonly UserRepository: IUserRepository) {}

  async execute(): Promise<Group[]> {
    return await this.UserRepository.meGroups();
  }
}

export default GetGroupsOfAuthenticatedUserUseCase;
