import { describe, test, expect, vi } from "vitest";
import LoginWithSystemUseCase from "@/src/application/usecases/auth/LoginWithSystemUseCase";
import { type ILoginWithSystemRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import ValidatorException from "@/src/domain/exceptions/ValidatorException";
import ValueObjectException from "@/src/domain/exceptions/ValueObjectException";
import Email from "@domain/valueObjects/Email";
import User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

describe("LoginWithSystemUseCase", () => {
    const validEmail = "usuario@teste.com";

    test("deve realizar login com sucesso quando e-mail e senha são válidos e retornar o usuário com seus grupos", async () => {
        const fakeUserGroup = {
            user: {
                name: "Usuário Teste"
            },
            groups: [
                { name: "VISITANTE" }
            ]
        } as unknown as { user: User, groups: Group[] };

        const repositoryMock: ILoginWithSystemRepository = {
            login: vi.fn().mockResolvedValue(fakeUserGroup),
        };

        const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);
        const result = await loginWithSystemUseCase.execute(validEmail, "senha123");

        expect(result).toBe(fakeUserGroup);
        expect(repositoryMock.login).toHaveBeenCalledTimes(1);
        expect(repositoryMock.login).toHaveBeenCalledWith(new Email(validEmail), "senha123");
    });

    test("deve lançar ValueObjectException quando o e-mail for inválido", async () => {
        const repositoryMock: ILoginWithSystemRepository = {
            login: vi.fn(),
        };

        const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);

        await expect(loginWithSystemUseCase.execute("email-invalido", "senha123")).rejects.toThrow(
            ValueObjectException
        );
        expect(repositoryMock.login).not.toHaveBeenCalled();
    });

    test.each(["", "   "])(
        "deve lançar ValidatorException quando a senha for vazia ou apenas espaços",
        async (invalidPassword) => {
            const repositoryMock: ILoginWithSystemRepository = {
                login: vi.fn(),
            };

            const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);

            await expect(loginWithSystemUseCase.execute(validEmail, invalidPassword)).rejects.toThrow(ValidatorException);
            expect(repositoryMock.login).not.toHaveBeenCalled();
        }
    );

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILoginWithSystemRepository = {
            login: vi.fn().mockRejectedValue(new Error("Credenciais inválidas")),
        };

        const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);

        await expect(loginWithSystemUseCase.execute(validEmail, "senha123")).rejects.toThrow("Credenciais inválidas");
    });
});
