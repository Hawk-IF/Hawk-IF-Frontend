import { describe, test, expect, vi } from "vitest";
import GetAuthenticatedUserUseCase from "@/src/application/usecases/auth/GetAuthenticatedUserUseCase";
import { type IGetAuthenticatedUserRepository } from "@/src/application/ports/output/auth/IAuthRepositories";
import type User from "@/src/domain/entities/access/UserEntity";

describe("GetAuthenticatedUserUseCase", () => {
    test("deve retornar o usuário autenticado vindo do repositório", async () => {
        const fakeUser = { id: "1", name: "Usuário Teste" } as unknown as User;
        const repositoryMock: IGetAuthenticatedUserRepository = {
            me: vi.fn().mockResolvedValue(fakeUser),
        };

        const getAuthenticatedUserUseCase = new GetAuthenticatedUserUseCase(repositoryMock);
        const user = await getAuthenticatedUserUseCase.execute();

        expect(repositoryMock.me).toHaveBeenCalledTimes(1);
        expect(user).toBe(fakeUser);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: IGetAuthenticatedUserRepository = {
            me: vi.fn().mockRejectedValue(new Error("Usuário não autenticado")),
        };

        const getAuthenticatedUserUseCase = new GetAuthenticatedUserUseCase(repositoryMock);

        await expect(getAuthenticatedUserUseCase.execute()).rejects.toThrow("Usuário não autenticado");
    });
});
