import { type ILoginWithSuapUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Validators
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Entities
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

class LoginWithSuapUseCase implements ILoginWithSuapUseCase {
  constructor(
    private readonly LoginWithSuapRepository: ILoginWithSuapRepository,
  ) {}

  async execute(accessCode: string): Promise<{ user: User; groups: Group[] }> {
    const validateAccessCodeString = requiredStringValidator.validate(
      "Código de acesso",
      accessCode,
    );

    if (validateAccessCodeString) {
      throw new ValidatorException([validateAccessCodeString]);
    }

    return await this.LoginWithSuapRepository.login(accessCode);
  }
}

export default LoginWithSuapUseCase;
