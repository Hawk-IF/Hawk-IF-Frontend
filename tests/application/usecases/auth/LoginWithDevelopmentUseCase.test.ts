import { describe, test, expect, vi } from "vitest";
import LoginWithDevelopmentUseCase from "@/src/application/usecases/auth/LoginWithDevelopmentUseCase";
import { type ILoginWithDevelopmentRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import Email from "@domain/valueObjects/Email";

describe("LoginWithDevelopmentUseCase", () => {
    const fakeEmail = new Email("usuario@teste.com");

    test("deve realizar login de desenvolvimento chamando o repositório com o e-mail", async () => {
        const repositoryMock: ILoginWithDevelopmentRepository = {
            login: vi.fn().mockResolvedValue(undefined),
        };

        const loginWithDevelopmentUseCase = new LoginWithDevelopmentUseCase(repositoryMock);
        await expect(loginWithDevelopmentUseCase.execute(fakeEmail)).resolves.toBeUndefined();

        expect(repositoryMock.login).toHaveBeenCalledTimes(1);
        expect(repositoryMock.login).toHaveBeenCalledWith(fakeEmail);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILoginWithDevelopmentRepository = {
            login: vi.fn().mockRejectedValue(new Error("Erro no login dev")),
        };

        const loginWithDevelopmentUseCase = new LoginWithDevelopmentUseCase(repositoryMock);

        await expect(loginWithDevelopmentUseCase.execute(fakeEmail)).rejects.toThrow("Erro no login dev");
    });
});
