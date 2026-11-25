import { type ILogoutUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILogoutRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

class LogoutUseCase implements ILogoutUseCase {
  constructor(private readonly logoutRepository: ILogoutRepository) {}

  async execute(): Promise<void> {
    await this.logoutRepository.logout();
  }
}

export default LogoutUseCase;
