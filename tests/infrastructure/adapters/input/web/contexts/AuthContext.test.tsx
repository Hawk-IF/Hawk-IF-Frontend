import { renderHook, act, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { describe, test, expect, vi, afterEach, beforeEach } from "vitest";

import { AuthProvider, useAuth } from "@web/contexts/AuthContext";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";
import type User from "@domain/entities/access/UserEntity";
import type Group from "@domain/entities/access/GroupEntity";

type AuthContextType = ReturnType<typeof useAuth>;

const mockAuthResult = {
    user: {} as User,
    groups: [] as Group[],
};

function createWrapper() {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
            mutations: {
                retry: false,
            },
        },
    });

    return ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>{children}</AuthProvider>
        </QueryClientProvider>
    );
}

describe("AuthContext", () => {
    beforeEach(() => {
        vi.spyOn(useCaseDependencies.verifyToken, "execute").mockRejectedValue(
            new Error("Não autenticado")
        );
        vi.spyOn(useCaseDependencies.refreshToken, "execute").mockRejectedValue(
            new Error("Sem refresh")
        );
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    test("deve lançar erro se useAuth for chamado fora do AuthProvider", () => {
        vi.spyOn(console, "error").mockImplementation(() => { });

        expect(() => renderHook(() => useAuth())).toThrow(
            "useAuth deve ser utilizado dentro de AuthProvider."
        );
    });

    test("deve iniciar com isAuthenticated como false", () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        expect(result.current.isAuthenticated).toBe(false);
    });

    test("deve autenticar automaticamente se verifyToken tiver sucesso na montagem", async () => {
        vi.spyOn(useCaseDependencies.verifyToken, "execute").mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isSuccess).toBe(true);
        });

        expect(result.current.isAuthenticated).toBe(true);
        expect(useCaseDependencies.refreshToken.execute).not.toHaveBeenCalled();
    });

    test("deve tentar refreshToken e autenticar se verifyToken falhar na montagem", async () => {
        vi.spyOn(useCaseDependencies.verifyToken, "execute").mockRejectedValue(
            new Error("Token expirado")
        );
        vi.spyOn(useCaseDependencies.refreshToken, "execute").mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isSuccess).toBe(true);
        });

        expect(useCaseDependencies.verifyToken.execute).toHaveBeenCalledTimes(1);
        expect(useCaseDependencies.refreshToken.execute).toHaveBeenCalledTimes(1);
        expect(result.current.isAuthenticated).toBe(true);
    });

    test("deve manter isAuthenticated como false se verifyToken e refreshToken falharem", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isSuccess).toBe(true);
        });

        expect(result.current.isAuthenticated).toBe(false);
    });

    test.each<{
        name: "register" | "loginWithSystem" | "loginWithDevelopment" | "loginWithSuap";
        trigger: (auth: AuthContextType) => Promise<unknown>;
        expectedArgs: unknown[];
    }>([
        {
            name: "register",
            trigger: (auth) =>
                auth.register.mutateAsync({
                    name: "Novo Usuário",
                    email: "novo@email.com",
                    password: "SenhaForte@123",
                    campus_id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                }),
            expectedArgs: [
                "Novo Usuário",
                "novo@email.com",
                "SenhaForte@123",
                "3fa85f64-5717-4562-b3fc-2c963f66afa6",
            ],
        },
        {
            name: "loginWithSystem",
            trigger: (auth) =>
                auth.loginWithSystem.mutateAsync({
                    email: "user@email.com",
                    password: "SenhaForte@123",
                }),
            expectedArgs: ["user@email.com", "SenhaForte@123"],
        },
        {
            name: "loginWithDevelopment",
            trigger: (auth) =>
                auth.loginWithDevelopment.mutateAsync({ email: "dev@email.com" }),
            expectedArgs: ["dev@email.com"],
        },
        {
            name: "loginWithSuap",
            trigger: (auth) =>
                auth.loginWithSuap.mutateAsync({ accessCode: "codigo-suap-123" }),
            expectedArgs: ["codigo-suap-123"],
        },
    ])(
        "deve autenticar o usuário e repassar os argumentos corretos ao chamar $name",
        async ({ name, trigger, expectedArgs }) => {
            const spy = vi
                .spyOn(useCaseDependencies[name], "execute")
                .mockResolvedValue(mockAuthResult);

            const { result } = renderHook(() => useAuth(), {
                wrapper: createWrapper(),
            });

            await waitFor(() => {
                expect(result.current.verifyToken.isLoading).toBe(false);
            });

            await act(async () => {
                await trigger(result.current);
            });

            expect(spy).toHaveBeenCalledTimes(1);
            expect(spy).toHaveBeenCalledWith(...expectedArgs);

            await waitFor(() => {
                expect(result.current.isAuthenticated).toBe(true);
            });
        }
    );

    test("deve manter isAuthenticated como false se a autenticação falhar", async () => {
        vi.spyOn(useCaseDependencies.loginWithSystem, "execute").mockRejectedValue(
            new Error("Credenciais inválidas")
        );

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isLoading).toBe(false);
        });

        await act(async () => {
            await expect(
                result.current.loginWithSystem.mutateAsync({
                    email: "user@email.com",
                    password: "wrong",
                })
            ).rejects.toThrow("Credenciais inválidas");
        });

        expect(result.current.isAuthenticated).toBe(false);
    });

    test("deve desautenticar o usuário ao chamar logout", async () => {
        vi.spyOn(useCaseDependencies.verifyToken, "execute").mockResolvedValue();
        vi.spyOn(useCaseDependencies.logout, "execute").mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.isAuthenticated).toBe(true);
        });

        await act(async () => {
            await result.current.logout.mutateAsync();
        });

        await waitFor(() => {
            expect(result.current.isAuthenticated).toBe(false);
        });
    });
});
