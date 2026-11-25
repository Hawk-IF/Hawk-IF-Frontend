import { type ILoginWithSystemUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithSystemRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Validators
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import type Email from "@domain/valueObjects/Email";

class LoginWithSystemUseCase implements ILoginWithSystemUseCase {
  constructor(
    private readonly loginWithSystemRepository: ILoginWithSystemRepository,
  ) {}

  async execute(email: Email, password: string): Promise<void> {
    const validatePasswordString = requiredStringValidator.validate(
      "Senha",
      password,
    );

    if (validatePasswordString) {
      throw new ValidatorException([validatePasswordString]);
    }

    await this.loginWithSystemRepository.login(email, password);
  }
}

export default LoginWithSystemUseCase;
