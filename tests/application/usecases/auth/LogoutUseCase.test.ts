import { describe, test, expect, vi } from "vitest";
import LogoutUseCase from "@/src/application/usecases/auth/LogoutUseCase";
import { type ILogoutRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

describe("LogoutUseCase", () => {
    test("deve chamar o repositório de logout corretamente", async () => {
        const repositoryMock: ILogoutRepository = {
            logout: vi.fn().mockResolvedValue(undefined),
        };

        const logoutUseCase = new LogoutUseCase(repositoryMock);
        await expect(logoutUseCase.execute()).resolves.toBeUndefined();

        expect(repositoryMock.logout).toHaveBeenCalledTimes(1);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILogoutRepository = {
            logout: vi.fn().mockRejectedValue(new Error("Erro ao realizar logout")),
        };

        const logoutUseCase = new LogoutUseCase(repositoryMock);

        await expect(logoutUseCase.execute()).rejects.toThrow("Erro ao realizar logout");
    });
});
