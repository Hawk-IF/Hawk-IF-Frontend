import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import RegisterRepository from "@api/repositories/auth/RegisterRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

import User from "@domain/entities/access/UserEntity";
import Group from "@domain/entities/access/GroupEntity";
import Email from "@domain/valueObjects/Email";
import UUID from "@domain/valueObjects/UUID";

describe("RegisterRepository", () => {
    let repository: RegisterRepository;
    let api: Pick<AxiosInstance, "post">;

    const mockResponse = {
        name: "Usuário Teste",
        photo_url: "https://example.com/photo.png",
        email: "teste@example.com",
        groups: [
            { name: "Teacher" },
            { name: "Student" },
        ],
    };

    beforeEach(() => {
        api = {
            post: vi.fn(),
        };

        repository = new RegisterRepository(
            api as AxiosInstance,
            exceptionMapperFactory
        );
    });

    test("deve cadastrar o usuário e reconstruir suas entidades", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: mockResponse,
        });

        const name = "Usuário Teste";
        const email = new Email("teste@email.com");
        const password = "SenhaForte@123";
        const campusId = new UUID("123e4567-e89b-12d3-a456-426614174000");

        const result = await repository.register(
            name,
            email,
            password,
            campusId
        );

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith("/account/register", {
            name,
            email: email.value,
            password,
            campus_id: campusId.value,
        });

        expect(result.user).toBeInstanceOf(User);
        expect(result.groups).toHaveLength(2);

        result.groups.forEach((group) => {
            expect(group).toBeInstanceOf(Group);
        });
    });
});
