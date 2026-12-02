import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import VerifyTokenRepository from "@api/repositories/auth/VerifyTokenRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

describe("VerifyTokenRepository", () => {
    let repository: VerifyTokenRepository;
    let api: Pick<AxiosInstance, "post">;

    beforeEach(() => {
        api = {
            post: vi.fn(),
        };

        repository = new VerifyTokenRepository(
            api as AxiosInstance,
            exceptionMapperFactory
        );
    });

    test("deve verificar o token com sucesso", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: undefined,
        });

        await expect(repository.verify()).resolves.toBeUndefined();

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith("/token/verify");
    });
});
