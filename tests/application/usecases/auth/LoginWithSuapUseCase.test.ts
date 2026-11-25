import { describe, test, expect, vi } from "vitest";
import LoginWithSuapUseCase from "@/src/application/usecases/auth/LoginWithSuapUseCase";
import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import ValidatorException from "@/src/domain/exceptions/ValidatorException";

describe("LoginWithSuapUseCase", () => {
    test("deve realizar login via SUAP com sucesso quando o código de acesso é válido", async () => {
        const repositoryMock: ILoginWithSuapRepository = {
            login: vi.fn().mockResolvedValue(undefined),
        };

        const loginWithSuapUseCase = new LoginWithSuapUseCase(repositoryMock);
        await expect(loginWithSuapUseCase.execute("codigo-suap-123")).resolves.toBeUndefined();

        expect(repositoryMock.login).toHaveBeenCalledTimes(1);
        expect(repositoryMock.login).toHaveBeenCalledWith("codigo-suap-123");
    });

    test.each(["", "   "])(
        "deve lançar ValidatorException quando o código de acesso for vazio ou apenas espaços",
        async (invalidCode) => {
            const repositoryMock: ILoginWithSuapRepository = {
                login: vi.fn(),
            };

            const loginWithSuapUseCase = new LoginWithSuapUseCase(repositoryMock);

            await expect(loginWithSuapUseCase.execute(invalidCode)).rejects.toThrow(ValidatorException);
            expect(repositoryMock.login).not.toHaveBeenCalled();
        }
    );

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: ILoginWithSuapRepository = {
            login: vi.fn().mockRejectedValue(new Error("Código SUAP inválido")),
        };

        const loginWithSuapUseCase = new LoginWithSuapUseCase(repositoryMock);

        await expect(loginWithSuapUseCase.execute("codigo-suap-123")).rejects.toThrow("Código SUAP inválido");
    });
});
