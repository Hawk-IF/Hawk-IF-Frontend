import { type ILogoutUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILogoutRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

class LogoutUseCase implements ILogoutUseCase {
  constructor(private readonly LogoutRepository: ILogoutRepository) {}

  async execute(): Promise<void> {
    await this.LogoutRepository.logout();
  }
}

export default LogoutUseCase;
