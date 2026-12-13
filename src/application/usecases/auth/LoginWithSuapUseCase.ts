import { type ILoginWithSuapUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

class LoginWithSuapUseCase implements ILoginWithSuapUseCase {
  constructor(
    private readonly LoginWithSuapRepository: ILoginWithSuapRepository,
  ) {}

  async execute(): Promise<void> {
    await this.LoginWithSuapRepository.login();
  }
}

export default LoginWithSuapUseCase;
