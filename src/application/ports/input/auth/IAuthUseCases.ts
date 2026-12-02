// Entities
import User from "@/src/domain/entities/access/UserEntity";
import Group from "@/src/domain/entities/access/GroupEntity";

export interface IRegisterUseCase {
  execute(
    name: string,
    email: string,
    password: string,
    campus_id: string,
  ): Promise<{ user: User; groups: Group[] }>;
}

export interface ILoginWithSystemUseCase {
  execute(
    email: string,
    password: string,
  ): Promise<{ user: User; groups: Group[] }>;
}

export interface ILoginWithSuapUseCase {
  execute(accessCode: string): Promise<{ user: User; groups: Group[] }>;
}

export interface ILoginWithDevelopmentUseCase {
  execute(email: string): Promise<{ user: User; groups: Group[] }>;
}

export interface IRefreshTokenUseCase {
  execute(): Promise<void>;
}

export interface IVerifyTokenUseCase {
  execute(): Promise<void>;
}

export interface ILogoutUseCase {
  execute(): Promise<void>;
}
