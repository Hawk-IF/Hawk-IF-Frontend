import { describe, test, expect, vi } from "vitest";
import GetAuthenticatedUserUseCase from "@/src/application/usecases/access/GetAuthenticatedUserUseCase";
import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";

describe("GetAuthenticatedUserUseCase", () => {
    test("deve retornar o usuário autenticado com seus grupos vindo do repositório", async () => {
        const fakeUserGroup = {
            user: {
                name: "Usuário Teste"
            },
            groups: [
                { name: "VISITANTE" }
            ]
        } as unknown as { user: User, groups: Group[] };
        
        const repositoryMock: IUserRepository = {
            me: vi.fn().mockResolvedValue(fakeUserGroup),
            meGroups: vi.fn()
        };

        const getAuthenticatedUserUseCase = new GetAuthenticatedUserUseCase(repositoryMock);
        const user = await getAuthenticatedUserUseCase.execute();

        expect(repositoryMock.me).toHaveBeenCalledTimes(1);
        expect(user).toBe(fakeUserGroup);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: IUserRepository = {
            me: vi.fn().mockRejectedValue(new Error("Usuário não autenticado")),
            meGroups: vi.fn()
        };

        const getAuthenticatedUserUseCase = new GetAuthenticatedUserUseCase(repositoryMock);

        await expect(getAuthenticatedUserUseCase.execute()).rejects.toThrow("Usuário não autenticado");
    });
});
