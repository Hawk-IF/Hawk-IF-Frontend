import { type IRefreshTokenUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type IRefreshTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

class RefreshTokenUseCase implements IRefreshTokenUseCase {
  constructor(
    private readonly refreshTokenRepository: IRefreshTokenRepository,
  ) {}

  async execute(): Promise<void> {
    await this.refreshTokenRepository.refresh();
  }
}

export default RefreshTokenUseCase;
