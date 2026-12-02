import { describe, test, expect, vi } from "vitest";
import VerifyTokenUseCase from "@/src/application/usecases/auth/VerifyTokenUseCase";
import { type IVerifyTokenRepository } from "@/src/application/ports/output/auth/IAuthRepositories";

describe("VerifyTokenUseCase", () => {
    test("deve chamar o repositório de verify token corretamente", async () => {
        const repositoryMock: IVerifyTokenRepository = {
            verify: vi.fn().mockResolvedValue(undefined),
        };

        const verifyTokenUseCase = new VerifyTokenUseCase(repositoryMock);
        await expect(verifyTokenUseCase.execute()).resolves.toBeUndefined();

        expect(repositoryMock.verify).toHaveBeenCalledTimes(1);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: IVerifyTokenRepository = {
            verify: vi.fn().mockRejectedValue(new Error("Erro ao verificar token")),
        };

        const verifyTokenUseCase = new VerifyTokenUseCase(repositoryMock);

        await expect(verifyTokenUseCase.execute()).rejects.toThrow("Erro ao verificar token");
    });
});
