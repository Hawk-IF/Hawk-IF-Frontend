import { type ILoginWithSystemUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithSystemRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Validators
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import Email from "@domain/valueObjects/Email";

// Entities
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

class LoginWithSystemUseCase implements ILoginWithSystemUseCase {
  constructor(
    private readonly LoginWithSystemRepository: ILoginWithSystemRepository,
  ) {}

  async execute(
    email: string,
    password: string,
  ): Promise<{ user: User; groups: Group[] }> {
    const validatePasswordString = requiredStringValidator.validate(
      "Senha",
      password,
    );

    if (validatePasswordString) {
      throw new ValidatorException([validatePasswordString]);
    }

    const valueEmail = new Email(email);

    return await this.LoginWithSystemRepository.login(valueEmail, password);
  }
}

export default LoginWithSystemUseCase;
