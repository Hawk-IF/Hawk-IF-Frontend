import { describe, test, expect, vi } from "vitest";
import LoginWithSuapUseCase from "@/src/application/usecases/auth/LoginWithSuapUseCase";
import { type ILoginWithSuapRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import ValidatorException from "@/src/domain/exceptions/ValidatorException";
import User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

describe("LoginWithSuapUseCase", () => {
    test("deve realizar login via SUAP com sucesso quando o código de acesso é válido e retornar o usuário com seus grupos", async () => {
        const fakeUserGroup = {
            user: {
                name: "Usuário Teste"
            },
            groups: [
                { name: "VISITANTE" }
            ]
        } as unknown as { user: User, groups: Group[] };

        const repositoryMock: ILoginWithSuapRepository = {
            login: vi.fn().mockResolvedValue(fakeUserGroup),
        };

        const loginWithSuapUseCase = new LoginWithSuapUseCase(repositoryMock);
        const result = await loginWithSuapUseCase.execute("codigo-suap-123");

        expect(result).toBe(fakeUserGroup);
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
