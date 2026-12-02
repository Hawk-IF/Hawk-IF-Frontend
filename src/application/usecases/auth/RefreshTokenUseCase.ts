import { type IRefreshTokenUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type IRefreshTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

class RefreshTokenUseCase implements IRefreshTokenUseCase {
  constructor(
    private readonly RefreshTokenRepository: IRefreshTokenRepository,
  ) {}

  async execute(): Promise<void> {
    await this.RefreshTokenRepository.refresh();
  }
}

export default RefreshTokenUseCase;
