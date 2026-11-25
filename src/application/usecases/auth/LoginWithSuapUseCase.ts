import { type ILoginWithSuapUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Validators
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

class LoginWithSuapUseCase implements ILoginWithSuapUseCase {
  constructor(
    private readonly loginWithSuapRepository: ILoginWithSuapRepository,
  ) {}

  async execute(accessCode: string): Promise<void> {
    const validateAccessCodeString = requiredStringValidator.validate(
      "Código de acesso",
      accessCode,
    );

    if (validateAccessCodeString) {
      throw new ValidatorException([validateAccessCodeString]);
    }

    await this.loginWithSuapRepository.login(accessCode);
  }
}

export default LoginWithSuapUseCase;
