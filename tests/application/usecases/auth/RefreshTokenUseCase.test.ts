import { describe, test, expect, vi } from "vitest";
import RefreshTokenUseCase from "@/src/application/usecases/auth/RefreshTokenUseCase";
import { type IRefreshTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

describe("RefreshTokenUseCase", () => {
    test("deve chamar o repositório de refresh token corretamente", async () => {
        const repositoryMock: IRefreshTokenRepository = {
            refresh: vi.fn().mockResolvedValue(undefined),
        };

        const refreshTokenUseCase = new RefreshTokenUseCase(repositoryMock);
        await expect(refreshTokenUseCase.execute()).resolves.toBeUndefined();

        expect(repositoryMock.refresh).toHaveBeenCalledTimes(1);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: IRefreshTokenRepository = {
            refresh: vi.fn().mockRejectedValue(new Error("Erro ao atualizar token")),
        };

        const refreshTokenUseCase = new RefreshTokenUseCase(repositoryMock);

        await expect(refreshTokenUseCase.execute()).rejects.toThrow("Erro ao atualizar token");
    });
});
