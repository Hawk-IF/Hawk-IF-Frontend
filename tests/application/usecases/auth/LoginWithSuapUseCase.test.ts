import { describe, test, expect, vi } from "vitest";
import LoginWithSuapUseCase from "@/src/application/usecases/auth/LoginWithSuapUseCase";
import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

describe("LoginWithSuapUseCase", () => {
    test("deve realizar login via SUAP com sucesso", async () => {
        const repositoryMock: ILoginWithSuapRepository = {
            login: vi.fn(),
        };

        const loginWithSuapUseCase = new LoginWithSuapUseCase(repositoryMock);
        await loginWithSuapUseCase.execute();

        expect(repositoryMock.login).toHaveBeenCalledTimes(1);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILoginWithSuapRepository = {
            login: vi.fn().mockRejectedValue(new Error("Não foi possível redirecionar para autenticação com o SUAP")),
        };

        const loginWithSuapUseCase = new LoginWithSuapUseCase(repositoryMock);

        await expect(loginWithSuapUseCase.execute()).rejects.toThrow("Não foi possível redirecionar para autenticação com o SUAP");
    });
});
