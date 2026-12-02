import { type IGetAuthenticatedUserUseCase } from "@application/ports/input/access/IUserUseCases";

// Repositories
import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";

// Entities
import User from "@/src/domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";

class GetAuthenticatedUserUseCase implements IGetAuthenticatedUserUseCase {
  constructor(private readonly UserRepository: IUserRepository) {}

  async execute(): Promise<{ user: User; groups: Group[] }> {
    return await this.UserRepository.me();
  }
}

export default GetAuthenticatedUserUseCase;
