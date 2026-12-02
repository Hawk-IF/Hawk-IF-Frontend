import { type ILoginWithDevelopmentUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithDevelopmentRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Value Objects
import Email from "@domain/valueObjects/Email";

// Entities
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

class LoginWithDevelopmentUseCase implements ILoginWithDevelopmentUseCase {
  constructor(
    private readonly LoginWithDevelopmentRepository: ILoginWithDevelopmentRepository,
  ) {}

  async execute(email: string): Promise<{ user: User; groups: Group[] }> {
    const valueEmail = new Email(email);

    return await this.LoginWithDevelopmentRepository.login(valueEmail);
  }
}

export default LoginWithDevelopmentUseCase;
