import { describe, test, expect, vi } from "vitest";
import LoginWithDevelopmentUseCase from "@/src/application/usecases/auth/LoginWithDevelopmentUseCase";
import { type ILoginWithDevelopmentRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import Email from "@domain/valueObjects/Email";
import ValueObjectException from "@domain/exceptions/ValueObjectException";
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

describe("LoginWithDevelopmentUseCase", () => {
    const validEmail = "usuario@teste.com";

    test("deve realizar login de desenvolvimento chamando o repositório e retornar o usuário com seus grupos", async () => {
        const fakeUserGroup = {
            user: {
                name: "Usuário Teste"
            }, 
            groups: [
                { name: "VISITANTE" }
            ]
        } as unknown as { user: User, groups: Group[] };

        const repositoryMock: ILoginWithDevelopmentRepository = {
            login: vi.fn().mockResolvedValue(fakeUserGroup),
        };

        const loginWithDevelopmentUseCase = new LoginWithDevelopmentUseCase(repositoryMock);
        const result = await loginWithDevelopmentUseCase.execute(validEmail);

        expect(result).toBe(fakeUserGroup);
        expect(repositoryMock.login).toHaveBeenCalledTimes(1);
        expect(repositoryMock.login).toHaveBeenCalledWith(new Email(validEmail));
    });

    test("deve lançar ValueObjectException e não chamar o repositório se o e-mail for inválido", async () => {
        const repositoryMock: ILoginWithDevelopmentRepository = {
            login: vi.fn(),
        };

        const loginWithDevelopmentUseCase = new LoginWithDevelopmentUseCase(repositoryMock);

        await expect(loginWithDevelopmentUseCase.execute("email-invalido")).rejects.toThrow(
            ValueObjectException
        );
        expect(repositoryMock.login).not.toHaveBeenCalled();
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILoginWithDevelopmentRepository = {
            login: vi.fn().mockRejectedValue(new Error("Erro no login dev")),
        };

        const loginWithDevelopmentUseCase = new LoginWithDevelopmentUseCase(repositoryMock);

        await expect(loginWithDevelopmentUseCase.execute(validEmail)).rejects.toThrow("Erro no login dev");
    });
});