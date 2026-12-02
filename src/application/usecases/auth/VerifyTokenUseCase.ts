import { type IVerifyTokenUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type IVerifyTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

class VerifyTokenUseCase implements IVerifyTokenUseCase {
  constructor(private readonly VerifyTokenRepository: IVerifyTokenRepository) {}

  async execute(): Promise<void> {
    await this.VerifyTokenRepository.verify();
  }
}

export default VerifyTokenUseCase;
