// Value Objects
import type Email from "@domain/valueObjects/Email";
import type Registration from "@/src/domain/valueObjects/Registration";
import type UUID from "@/src/domain/valueObjects/UUID";

// Entities
import User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

export interface IRegisterRepository {
  register(
    name: string,
    email: Email,
    password: string,
    campus_id: UUID,
  ): Promise<{ user: User; groups: Group[] }>;
}

export interface IRefreshTokenRepository {
  refresh(): Promise<void>;
}

export interface IVerifyTokenRepository {
  verify(): Promise<void>;
}

export interface ILogoutRepository {
  logout(): Promise<void>;
}

export interface ILoginWithSystemRepository {
  login(
    identifier: Email | Registration,
    password: string,
  ): Promise<{ user: User; groups: Group[] }>;
}

export interface ILoginWithSuapRepository {
  login(): Promise<void>;
}

export interface ILoginWithDevelopmentRepository {
  login(email: Email): Promise<{ user: User; groups: Group[] }>;
}
