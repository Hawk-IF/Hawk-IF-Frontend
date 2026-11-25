// Value Objects
import type Email from "@domain/valueObjects/Email";

// Entities
import User from "@/src/domain/entities/access/UserEntity";

export interface IGetAuthenticatedUserRepository {
  me(): Promise<User>;
}

export interface IRefreshTokenRepository {
  refresh(): Promise<void>;
}

export interface ILogoutRepository {
  logout(): Promise<void>;
}

export interface ILoginWithSystemRepository {
  login(email: Email, password: string): Promise<void>;
}

export interface ILoginWithSuapRepository {
  login(accessCode: string): Promise<void>;
}

export interface ILoginWithDevelopmentRepository {
  login(email: Email): Promise<void>;
}
