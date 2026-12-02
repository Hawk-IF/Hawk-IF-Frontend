import { describe, test, expect, beforeEach, vi } from "vitest";
import type { AxiosInstance } from "axios";

import LogoutRepository from "@api/repositories/auth/LogoutRepository";
import { exceptionMapperFactory } from "@/src/core/di/AdapterOutputApiDependencies";

describe("LogoutRepository", () => {
    let logoutRepository: LogoutRepository;
    let api: Pick<AxiosInstance, "post">;

    beforeEach(() => {
        api = {
            post: vi.fn(),
        };

        logoutRepository = new LogoutRepository(
            api as AxiosInstance,
            exceptionMapperFactory
        );
    });

    test("deve realizar logout com sucesso", async () => {
        vi.mocked(api.post).mockResolvedValueOnce({
            data: undefined,
        });

        await expect(logoutRepository.logout()).resolves.toBeUndefined();

        expect(api.post).toHaveBeenCalledOnce();
        expect(api.post).toHaveBeenCalledWith("/token/logout");
    });
});
