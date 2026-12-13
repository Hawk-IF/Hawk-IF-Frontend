import { describe, test, expect, vi, afterEach } from "vitest";
import LoginWithSuapRepository from "@api/repositories/auth/LoginWithSuapRepository";

describe("LoginWithSuapRepository", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test("deve redirecionar para a rota de autenticação SUAP", async () => {
        const repository = new LoginWithSuapRepository();

        const locationSpy = vi.spyOn(window, "location", "get");

        await repository.login();

        expect(locationSpy).toHaveBeenCalled();
    });
});