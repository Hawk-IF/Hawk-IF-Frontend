import { describe, test, expect, vi } from "vitest";
import GetGroupsOfAuthenticatedUserUseCase from "@/src/application/usecases/access/GetGroupsOfAuthenticatedUserUseCase";
import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";
import type Group from "@/src/domain/entities/access/GroupEntity";

describe("GetGroupsOfAuthenticatedUserUseCase", () => {
    test("deve retornar os grupos do usuário autenticado autenticado vindo do repositório", async () => {
        const fakeGroup = [
            { name: "VISITANTE" }
        ] as unknown as Group[];

        const repositoryMock: IUserRepository = {
            me: vi.fn(),
            meGroups: vi.fn().mockResolvedValue(fakeGroup)
        };

        const getGroupsOfAuthenticatedUserUseCase = new GetGroupsOfAuthenticatedUserUseCase(repositoryMock);
        const user = await getGroupsOfAuthenticatedUserUseCase.execute();

        expect(repositoryMock.meGroups).toHaveBeenCalledTimes(1);
        expect(user).toBe(fakeGroup);
    });

    test("deve repassar a exceção caso o repositório falhe", async () => {
        const repositoryMock: IUserRepository = {
            me: vi.fn(),
            meGroups: vi.fn().mockRejectedValue(new Error("Usuário não autenticado"))
        };

        const getGroupsOfAuthenticatedUserUseCase = new GetGroupsOfAuthenticatedUserUseCase(repositoryMock);

        await expect(getGroupsOfAuthenticatedUserUseCase.execute()).rejects.toThrow("Usuário não autenticado");
    });
});
