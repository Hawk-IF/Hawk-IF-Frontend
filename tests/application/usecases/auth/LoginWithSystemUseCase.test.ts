import { describe, test, expect, vi } from "vitest";
import LoginWithSystemUseCase from "@/src/application/usecases/auth/LoginWithSystemUseCase";
import { type ILoginWithSystemRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import ValidatorException from "@/src/domain/exceptions/ValidatorException";
import Email from "@domain/valueObjects/Email";

describe("LoginWithSystemUseCase", () => {
    const fakeEmail = new Email("usuario@teste.com");

    test("deve realizar login com sucesso quando e-mail e senha são válidos", async () => {
        const repositoryMock: ILoginWithSystemRepository = {
            login: vi.fn().mockResolvedValue(undefined),
        };

        const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);
        await expect(loginWithSystemUseCase.execute(fakeEmail, "senha123")).resolves.toBeUndefined();

        expect(repositoryMock.login).toHaveBeenCalledTimes(1);
        expect(repositoryMock.login).toHaveBeenCalledWith(fakeEmail, "senha123");
    });

    test.each(["", "   "])(
        "deve lançar ValidatorException quando a senha for vazia ou apenas espaços",
        async (invalidPassword) => {
            const repositoryMock: ILoginWithSystemRepository = {
                login: vi.fn(),
            };

            const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);

            await expect(loginWithSystemUseCase.execute(fakeEmail, invalidPassword)).rejects.toThrow(ValidatorException);
            expect(repositoryMock.login).not.toHaveBeenCalled();
        }
    );

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILoginWithSystemRepository = {
            login: vi.fn().mockRejectedValue(new Error("Credenciais inválidas")),
        };

        const loginWithSystemUseCase = new LoginWithSystemUseCase(repositoryMock);

        await expect(loginWithSystemUseCase.execute(fakeEmail, "senha123")).rejects.toThrow("Credenciais inválidas");
    });
});
