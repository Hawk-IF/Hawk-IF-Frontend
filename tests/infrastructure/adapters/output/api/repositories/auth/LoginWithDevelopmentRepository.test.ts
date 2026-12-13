import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import LoginWithDevelopmentRepository from "@api/repositories/auth/LoginWithDevelopmentRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

import Email from "@domain/valueObjects/Email";
import User from "@domain/entities/access/UserEntity";
import Group from "@domain/entities/access/GroupEntity";

describe("LoginWithDevelopmentRepository", () => {
    let repository: LoginWithDevelopmentRepository;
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

        repository = new LoginWithDevelopmentRepository(
            api as AxiosInstance,
            exceptionMapperFactory
        );
    });

    test("deve autenticar o usuário e reconstruir suas entidades", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: mockResponse,
        });

        const email = new Email("teste@email.com");

        const result = await repository.login(email);

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith(
            "/token/login-any-user",
            { email: email.value }
        );

        expect(result.user).toBeInstanceOf(User);
        expect(result.groups).toHaveLength(2);

        result.groups.forEach((group) => {
            expect(group).toBeInstanceOf(Group);
        });
    });
});