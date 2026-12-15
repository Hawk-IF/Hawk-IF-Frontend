import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import UserRepository from "@api/repositories/access/UserRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

import User from "@domain/entities/access/UserEntity";
import Group from "@domain/entities/access/GroupEntity";
import Campus from "@/src/domain/entities/locations/CampusEntity";
import Institution from "@/src/domain/entities/locations/InstitutionEntity";
import UUID from "@domain/valueObjects/UUID";
import Email from "@domain/valueObjects/Email";
import Registration from "@/src/domain/valueObjects/Registration";

describe("UserRepository", () => {
    let repository: UserRepository;
    let api: Pick<AxiosInstance, "get">;

    const mockUserResponse = {
        id: "123e4567-e89b-12d3-a456-426614174000",
        name: "Usuário Teste",
        photo_url: "https://example.com/photo.png",
        registration: "202600001",
        email: "teste@email.com",
        groups: [{ name: "Coordenador" }, { name: "Visitante" }],
        campus: {
            name: "Campus Teste",
            acronym: "CT",
            institution: {
                name: "Institution Teste",
                acronym: "IT",
            },
        },
    };

    const mockGroupsResponse = [{ name: "Coordenador" }, { name: "Visitante" }];

    beforeEach(() => {
        api = {
            get: vi.fn(),
        };

        repository = new UserRepository(
            api as AxiosInstance,
            exceptionMapperFactory,
        );
    });

    test("deve buscar os dados do usuário autenticado e reconstruir suas entidades", async () => {
        vi.mocked(api.get).mockResolvedValueOnce({
            data: mockUserResponse,
        });

        const result = await repository.me();

        expect(api.get).toHaveBeenCalledOnce();
        expect(api.get).toHaveBeenCalledWith("/account/me");

        expect(result.user).toBeInstanceOf(User);
        expect(result.groups).toHaveLength(2);
        expect(result.groups.every((group) => group instanceof Group)).toBe(true);
        expect(result.campus).toBeInstanceOf(Campus);
        expect(result.institution).toBeInstanceOf(Institution);

        expect(result.user.id).toEqual(new UUID(mockUserResponse.id));
        expect(result.user.name).toBe(mockUserResponse.name);
        expect(result.user.email).toEqual(new Email(mockUserResponse.email));
        expect(result.user.photo_url).toBe(mockUserResponse.photo_url);
        expect(result.user.registration).toEqual(
            new Registration(mockUserResponse.registration),
        );

        expect(result.campus.name).toBe(mockUserResponse.campus.name);
        expect(result.campus.acronym).toBe(mockUserResponse.campus.acronym);
        expect(result.institution.name).toBe(
            mockUserResponse.campus.institution.name,
        );
        expect(result.institution.acronym).toBe(
            mockUserResponse.campus.institution.acronym,
        );
    });

    test("deve reconstruir registration como null quando não informado", async () => {
        vi.mocked(api.get).mockResolvedValueOnce({
            data: {
                ...mockUserResponse,
                registration: null,
            },
        });

        const result = await repository.me();

        expect(result.user.registration).toBeNull();
    });

    test("deve buscar os grupos do usuário autenticado e reconstruir suas entidades", async () => {
        vi.mocked(api.get).mockResolvedValueOnce({
            data: mockGroupsResponse,
        });

        const result = await repository.meGroups();

        expect(api.get).toHaveBeenCalledOnce();
        expect(api.get).toHaveBeenCalledWith("/account/me/groups");

        expect(result).toHaveLength(2);
        expect(result.every((group) => group instanceof Group)).toBe(true);
    });
});