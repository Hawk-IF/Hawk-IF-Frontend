import { type IGetAuthenticatedUserUseCase } from "@application/ports/input/access/IUserUseCases";

// Repositories
import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";

// Entities
import User from "@/src/domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Institution from "@/src/domain/entities/locations/InstitutionEntity";

class GetAuthenticatedUserUseCase implements IGetAuthenticatedUserUseCase {
  constructor(private readonly UserRepository: IUserRepository) {}

  async execute(): Promise<{
    user: User;
    groups: Group[];
    campus: Campus;
    institution: Institution;
  }> {
    return await this.UserRepository.me();
  }
}

export default GetAuthenticatedUserUseCase;
