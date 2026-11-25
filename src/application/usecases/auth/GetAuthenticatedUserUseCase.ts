import { type IGetAuthenticatedUserUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type IGetAuthenticatedUserRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Entities
import User from "@/src/domain/entities/access/UserEntity";

class GetAuthenticatedUserUseCase implements IGetAuthenticatedUserUseCase {
  constructor(
    private readonly getAuthenticatedUserRepository: IGetAuthenticatedUserRepository,
  ) {}

  async execute(): Promise<User> {
    return await this.getAuthenticatedUserRepository.me();
  }
}

export default GetAuthenticatedUserUseCase;
