import { type ILoginWithDevelopmentUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithDevelopmentRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Value Objects
import type Email from "@domain/valueObjects/Email";

class LoginWithDevelopmentUseCase implements ILoginWithDevelopmentUseCase {
  constructor(
    private readonly loginWithDevelopmentRepository: ILoginWithDevelopmentRepository,
  ) {}

  async execute(email: Email): Promise<void> {
    await this.loginWithDevelopmentRepository.login(email);
  }
}

export default LoginWithDevelopmentUseCase;
