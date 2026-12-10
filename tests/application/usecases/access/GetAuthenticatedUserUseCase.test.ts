import { describe, test, expect, vi } from "vitest";
import GetAuthenticatedUserUseCase from "@/src/application/usecases/access/GetAuthenticatedUserUseCase";
import { type IUserRepository } from "@/src/application/ports/output/access/IUserRepository";
import type User from "@/src/domain/entities/access/UserEntity";
import type Group from "@/src/domain/entities/access/GroupEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";
import type Institution from "@/src/domain/entities/locations/InstitutionEntity";

describe("GetAuthenticatedUserUseCase", () => {
    test("deve retornar o usuário autenticado com seus grupos, campus e instituição vindo do repositório", async () => {
        const fakeUserGroup = {
            user: {
                name: "Usuário Teste"
            },
            groups: [
                { name: "VISITANTE" }
            ],
            campus: {
                name: "Campus Teste",
                acronym: "CT",
            },
            institution: {
                name: "Institution Teste",
                acronym: "IT",
            }
        } as unknown as { user: User, groups: Group[], campus: Campus, institution: Institution };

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
