import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";

import AppRoutes from "@web/routes/AppRoutes";
import { useAuth } from "@web/contexts/AuthContext";

vi.mock("@web/contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@web/routes/AuthRoutes", () => ({
    default: () => <div data-testid="auth-routes">Rotas de Autenticação</div>,
}));

vi.mock("@web/routes/DashboardRoutes", () => ({
    default: () => <div data-testid="dashboard-routes">Rotas do Dashboard</div>,
}));

vi.mock("@web/pages/LoadingPage", () => ({
    default: () => <div data-testid="loading-page">Carregando...</div>,
}));

describe("AppRoutes", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve renderizar LoadingPage enquanto verifyToken estiver carregando", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            isAuthenticated: false,
            verifyToken: {
                isLoading: true,
            } as unknown as ReturnType<typeof useAuth>["verifyToken"],
        });

        render(
            <MemoryRouter initialEntries={["/"]}>
                <AppRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("loading-page")).toBeInTheDocument();
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
    });

    test("deve renderizar AuthRoutes quando o usuário NÃO estiver autenticado", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            isAuthenticated: false,
            verifyToken: {
                isLoading: false,
            } as unknown as ReturnType<typeof useAuth>["verifyToken"],
        });

        render(
            <MemoryRouter initialEntries={["/"]}>
                <AppRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("auth-routes")).toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("loading-page")).not.toBeInTheDocument();
    });

    test("deve renderizar DashboardRoutes quando o usuário estiver autenticado", () => {
        vi.mocked(useAuth, { partial: true }).mockReturnValue({
            isAuthenticated: true,
            verifyToken: {
                isLoading: false,
            } as unknown as ReturnType<typeof useAuth>["verifyToken"],
        });

        render(
            <MemoryRouter initialEntries={["/"]}>
                <AppRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("dashboard-routes")).toBeInTheDocument();
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("loading-page")).not.toBeInTheDocument();
    });
});