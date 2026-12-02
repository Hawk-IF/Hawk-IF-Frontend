import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import RefreshTokenRepository from "@api/repositories/auth/RefreshTokenRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

describe("RefreshTokenRepository", () => {
    let repository: RefreshTokenRepository;
    let api: Pick<AxiosInstance, "post">;

    beforeEach(() => {
        api = {
            post: vi.fn(),
        };

        repository = new RefreshTokenRepository(
            api as AxiosInstance,
            exceptionMapperFactory
        );
    });

    test("deve atualizar o token com sucesso", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: undefined,
        });

        await expect(repository.refresh()).resolves.toBeUndefined();

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith("/token/refresh");
    });
});
