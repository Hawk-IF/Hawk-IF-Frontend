import { type IRegisterUseCase } from "@application/ports/input/auth/IAuthUseCases";

// Repositories
import { type IRegisterRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

// Validators
import requiredStringValidator from "@/src/domain/validators/RequiredStringValidator";

// Exceptions
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

// Value Objects
import Email from "@domain/valueObjects/Email";
import UUID from "@/src/domain/valueObjects/UUID";

// Entities
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

class RegisterUseCase implements IRegisterUseCase {
  constructor(private readonly RegisterRepository: IRegisterRepository) {}

  async execute(
    name: string,
    email: string,
    password: string,
    campus_id: string,
  ): Promise<{ user: User; groups: Group[] }> {
    const erros = [];

    const validateNameString = requiredStringValidator.validate("Nome", name);

    const validatePasswordString = requiredStringValidator.validate(
      "Senha",
      password,
    );

    if (validateNameString) erros.push(validateNameString);
    if (validatePasswordString) erros.push(validatePasswordString);

    if (erros.length > 0) {
      throw new ValidatorException(erros);
    }

    const valueEmail = new Email(email);
    const valueCampusID = new UUID(campus_id);

    return await this.RegisterRepository.register(
      name,
      valueEmail,
      password,
      valueCampusID,
    );
  }
}

export default RegisterUseCase;
