import { renderHook, act, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
    describe,
    test,
    expect,
    vi,
    afterEach,
    beforeEach,
} from "vitest";

import type { ReactNode } from "react";
import { AuthProvider, useAuth } from "@web/shared/contexts/AuthContext";
import { useUser } from "@web/shared/contexts/UserContext";
import { useLocalStorage } from "@web/shared/contexts/LocalStorageContext";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

import type User from "@domain/entities/access/UserEntity";
import type Group from "@domain/entities/access/GroupEntity";

type AuthContextType = ReturnType<typeof useAuth>;

vi.mock("@web/shared/contexts/UserContext", () => ({
    useUser: vi.fn(),
}));

vi.mock("@web/shared/contexts/LocalStorageContext", () => ({
    useLocalStorage: vi.fn(),
}));

const mockedUseUser = vi.mocked(useUser);
const mockedUseLocalStorage = vi.mocked(useLocalStorage);

const mockSetUser = vi.fn();
const mockSetGroups = vi.fn();
const mockRefetchUser = vi.fn();
const mockClearAllUser = vi.fn();
const mockRemoveQuickAccessIds = vi.fn();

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
        vi.clearAllMocks();

        mockedUseUser.mockReturnValue({
            setUser: mockSetUser,
            setGroups: mockSetGroups,
            refetchUser: mockRefetchUser,
            clearAllUser: mockClearAllUser,
        } as unknown as ReturnType<typeof useUser>);

        mockedUseLocalStorage.mockReturnValue({
            quickAccessIds: [],
            setQuickAccessIds: vi.fn(),
            removeQuickAccessIds: mockRemoveQuickAccessIds,
            clearAllStorage: vi.fn(),
        } as ReturnType<typeof useLocalStorage>);

        vi.spyOn(
            useCaseDependencies.verifyToken,
            "execute"
        ).mockRejectedValue(new Error("Não autenticado"));

        vi.spyOn(
            useCaseDependencies.refreshToken,
            "execute"
        ).mockRejectedValue(new Error("Sem refresh"));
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

    test("deve iniciar com isAuthenticated como false", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isFetched).toBe(true);
        });

        expect(result.current.isAuthenticated).toBe(false);
    });

    test("deve autenticar automaticamente quando verifyToken tiver sucesso", async () => {
        vi.spyOn(
            useCaseDependencies.verifyToken,
            "execute"
        ).mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.isAuthenticated).toBe(true);
        });

        expect(mockRefetchUser).toHaveBeenCalledOnce();
        expect(useCaseDependencies.refreshToken.execute).not.toHaveBeenCalled();
    });

    test("deve tentar refreshToken quando verifyToken falhar", async () => {
        vi.spyOn(
            useCaseDependencies.refreshToken,
            "execute"
        ).mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.isAuthenticated).toBe(true);
        });

        expect(useCaseDependencies.verifyToken.execute).toHaveBeenCalledOnce();
        expect(useCaseDependencies.refreshToken.execute).toHaveBeenCalledOnce();
        expect(mockRefetchUser).toHaveBeenCalledOnce();
    });

    test("deve manter isAuthenticated como false quando verifyToken e refreshToken falharem", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isSuccess).toBe(true);
        });

        expect(result.current.isAuthenticated).toBe(false);

        expect(mockClearAllUser).toHaveBeenCalledOnce();
        expect(mockRemoveQuickAccessIds).toHaveBeenCalledOnce();
    });

    test.each<{
        name: "register" | "loginWithSystem" | "loginWithDevelopment";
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
                    identifier: "user@email.com",
                    password: "SenhaForte@123",
                }),
            expectedArgs: ["user@email.com", "SenhaForte@123"],
        },
        {
            name: "loginWithDevelopment",
            trigger: (auth) =>
                auth.loginWithDevelopment.mutateAsync({
                    email: "dev@email.com",
                }),
            expectedArgs: ["dev@email.com"],
        },
    ])(
        "deve autenticar e atualizar os dados do usuário ao chamar $name",
        async ({ name, trigger, expectedArgs }) => {
            const spy = vi
                .spyOn(useCaseDependencies[name], "execute")
                .mockResolvedValue(mockAuthResult);

            const { result } = renderHook(() => useAuth(), {
                wrapper: createWrapper(),
            });

            await waitFor(() => {
                expect(result.current.verifyToken.isFetched).toBe(true);
            });

            await act(async () => {
                await trigger(result.current);
            });

            expect(spy).toHaveBeenCalledOnce();
            expect(spy).toHaveBeenCalledWith(...expectedArgs);

            expect(mockSetUser).toHaveBeenCalledWith(mockAuthResult.user);
            expect(mockSetGroups).toHaveBeenCalledWith(mockAuthResult.groups);

            await waitFor(() => {
                expect(result.current.isAuthenticated).toBe(true);
            });
        }
    );

    test("deve iniciar a autenticação SUAP ao chamar loginWithSuap", async () => {
        const spy = vi
            .spyOn(useCaseDependencies.loginWithSuap, "execute")
            .mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isFetched).toBe(true);
        });

        await act(async () => {
            await result.current.loginWithSuap.mutateAsync();
        });

        expect(spy).toHaveBeenCalledOnce();

        expect(mockSetUser).not.toHaveBeenCalled();
        expect(mockSetGroups).not.toHaveBeenCalled();
        expect(result.current.isAuthenticated).toBe(false);
    });

    test("deve manter isAuthenticated como false quando a autenticação falhar", async () => {
        vi.spyOn(
            useCaseDependencies.loginWithSystem,
            "execute"
        ).mockRejectedValue(new Error("Credenciais inválidas"));

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isFetched).toBe(true);
        });

        await act(async () => {
            await expect(
                result.current.loginWithSystem.mutateAsync({
                    identifier: "user@email.com",
                    password: "wrong",
                })
            ).rejects.toThrow("Credenciais inválidas");
        });

        expect(result.current.isAuthenticated).toBe(false);
        expect(mockSetUser).not.toHaveBeenCalled();
        expect(mockSetGroups).not.toHaveBeenCalled();
    });

    test("deve atualizar o estado de autenticação e buscar o usuário ao renovar o token", async () => {
        vi.spyOn(
            useCaseDependencies.refreshToken,
            "execute"
        ).mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isFetched).toBe(true);
        });

        mockRefetchUser.mockClear();

        await act(async () => {
            await result.current.refreshToken.mutateAsync();
        });

        expect(mockRefetchUser).toHaveBeenCalledOnce();
    });

    test("deve limpar os dados do usuário quando a renovação do token falhar", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.verifyToken.isFetched).toBe(true);
        });

        mockClearAllUser.mockClear();
        mockRemoveQuickAccessIds.mockClear();

        await act(async () => {
            await expect(
                result.current.refreshToken.mutateAsync()
            ).rejects.toThrow("Sem refresh");
        });

        expect(mockClearAllUser).toHaveBeenCalledOnce();
        expect(mockRemoveQuickAccessIds).toHaveBeenCalledOnce();

        expect(result.current.isAuthenticated).toBe(false);
    });

    test("deve desautenticar e limpar os dados do usuário ao chamar logout", async () => {
        vi.spyOn(
            useCaseDependencies.verifyToken,
            "execute"
        ).mockResolvedValue();

        vi.spyOn(
            useCaseDependencies.logout,
            "execute"
        ).mockResolvedValue();

        const { result } = renderHook(() => useAuth(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => {
            expect(result.current.isAuthenticated).toBe(true);
        });

        await act(async () => {
            await result.current.logout.mutateAsync();
        });

        expect(useCaseDependencies.logout.execute).toHaveBeenCalledOnce();

        expect(mockClearAllUser).toHaveBeenCalledOnce();
        expect(mockRemoveQuickAccessIds).toHaveBeenCalledOnce();

        await waitFor(() => {
            expect(result.current.isAuthenticated).toBe(false);
        });
    });
});
