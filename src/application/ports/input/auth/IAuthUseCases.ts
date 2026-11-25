// Value Objects
import type Email from "@domain/valueObjects/Email";

// Entities
import User from "@/src/domain/entities/access/UserEntity";

export interface ILoginWithSystemUseCase {
  execute(email: Email, password: string): Promise<void>;
}

export interface ILoginWithSuapUseCase {
  execute(accessCode: string): Promise<void>;
}

export interface ILoginWithDevelopmentUseCase {
  execute(email: Email): Promise<void>;
}

export interface IGetAuthenticatedUserUseCase {
  execute(): Promise<User>;
}

export interface IRefreshTokenUseCase {
  execute(): Promise<void>;
}

export interface ILogoutUseCase {
  execute(): Promise<void>;
}
