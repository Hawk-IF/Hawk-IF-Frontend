import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import LoginWithSystemRepository from "@api/repositories/auth/LoginWithSystemRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

import Email from "@domain/valueObjects/Email";
import Registration from "@domain/valueObjects/Registration";
import User from "@domain/entities/access/UserEntity";
import Group from "@domain/entities/access/GroupEntity";

describe("LoginWithSystemRepository", () => {
    let repository: LoginWithSystemRepository;
    let api: Pick<AxiosInstance, "post">;

    const mockResponse = {
        name: "Usuário Teste",
        photo_url: "https://example.com/photo.png",
        email: "teste@example.com",
        groups: [{ name: "Teacher" }, { name: "Student" }],
    };

    beforeEach(() => {
        api = {
            post: vi.fn(),
        };

        repository = new LoginWithSystemRepository(
            api as AxiosInstance,
            exceptionMapperFactory,
        );
    });

    test("deve autenticar usando Email e reconstruir usuário e grupos", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: mockResponse,
        });

        const identifier = new Email("teste@email.com");
        const password = "secret-password";

        const result = await repository.login(identifier, password);

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith("/token/access", {
            identify: identifier.value,
            password,
        });

        expect(result.user).toBeInstanceOf(User);
        expect(result.user.email).toBeInstanceOf(Email);
        expect(result.groups).toHaveLength(2);

        result.groups.forEach((group) => {
            expect(group).toBeInstanceOf(Group);
        });
    });

    test("deve autenticar usando Registration e reconstruir usuário e grupos", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: mockResponse,
        });

        const identifier = new Registration("20241001");
        const password = "secret-password";

        const result = await repository.login(identifier, password);

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith("/token/access", {
            identify: identifier.value,
            password,
        });

        expect(result.user).toBeInstanceOf(User);
        expect(result.groups).toHaveLength(2);
    });
});