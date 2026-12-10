import { render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";

import AppRoutes from "@web/routes/AppRoutes";
import { useAuth } from "@web/shared/contexts/AuthContext";
import { useUser } from "@web/shared/contexts/UserContext";
import { useRoutes } from "@web/shared/contexts/RoutesContext";

vi.mock("@web/shared/contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@web/shared/contexts/UserContext", () => ({
    useUser: vi.fn(),
}));

vi.mock("@web/shared/contexts/RoutesContext", () => ({
    useRoutes: vi.fn(),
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

vi.mock("@web/pages/ForbiddenPage", () => ({
    default: () => <div data-testid="forbidden-page">Acesso negado</div>,
}));

const LocationDisplay = () => {
    const location = useLocation();

    return <div data-testid="current-location">{location.pathname}</div>;
};

describe("AppRoutes", () => {
    beforeEach(() => {
        vi.clearAllMocks();

        vi.mocked(useAuth).mockReturnValue({
            isAuthenticated: false,
            verifyToken: {
                isLoading: false,
            },
        } as ReturnType<typeof useAuth>);

        vi.mocked(useUser).mockReturnValue({
            isLoading: false,
        } as ReturnType<typeof useUser>);

        vi.mocked(useRoutes).mockReturnValue({
            canAccessRoute: vi.fn().mockReturnValue(true),
            routes: {
                LOGIN: {
                    path: "/login",
                },
            },
        } as unknown as ReturnType<typeof useRoutes>);
    });

    const renderAppRoutes = (initialEntry = "/") =>
        render(
            <MemoryRouter initialEntries={[initialEntry]}>
                <AppRoutes />
                <LocationDisplay />
            </MemoryRouter>
        );

    test("deve renderizar LoadingPage enquanto verifyToken estiver carregando", () => {
        vi.mocked(useAuth).mockReturnValue({
            isAuthenticated: false,
            verifyToken: {
                isLoading: true,
            },
        } as ReturnType<typeof useAuth>);

        renderAppRoutes();

        expect(screen.getByTestId("loading-page")).toBeInTheDocument();
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
    });

    test("deve renderizar LoadingPage enquanto os dados do usuário estiverem carregando", () => {
        vi.mocked(useUser).mockReturnValue({
            isLoading: true,
        } as ReturnType<typeof useUser>);

        renderAppRoutes();

        expect(screen.getByTestId("loading-page")).toBeInTheDocument();
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
    });

    test("deve redirecionar para login quando o usuário não estiver autenticado e não puder acessar a rota", () => {
        vi.mocked(useRoutes).mockReturnValue({
            canAccessRoute: vi.fn().mockReturnValue(false),
            routes: {
                LOGIN: {
                    path: "/login",
                },
            },
        } as unknown as ReturnType<typeof useRoutes>);

        renderAppRoutes();

        expect(screen.getByTestId("current-location")).toHaveTextContent("/login");
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
    });

    test("deve renderizar ForbiddenPage quando o usuário autenticado não puder acessar a rota", () => {
        vi.mocked(useAuth).mockReturnValue({
            isAuthenticated: true,
            verifyToken: {
                isLoading: false,
            },
        } as ReturnType<typeof useAuth>);

        vi.mocked(useRoutes).mockReturnValue({
            canAccessRoute: vi.fn().mockReturnValue(false),
            routes: {
                LOGIN: {
                    path: "/login",
                },
            },
        } as unknown as ReturnType<typeof useRoutes>);

        renderAppRoutes();

        expect(screen.getByTestId("forbidden-page")).toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
    });

    test("deve renderizar AuthRoutes quando o usuário não estiver autenticado e puder acessar a rota", () => {
        renderAppRoutes();

        expect(screen.getByTestId("auth-routes")).toBeInTheDocument();
        expect(screen.queryByTestId("dashboard-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("loading-page")).not.toBeInTheDocument();
    });

    test("deve renderizar DashboardRoutes quando o usuário estiver autenticado e puder acessar a rota", () => {
        vi.mocked(useAuth).mockReturnValue({
            isAuthenticated: true,
            verifyToken: {
                isLoading: false,
            },
        } as ReturnType<typeof useAuth>);

        renderAppRoutes();

        expect(screen.getByTestId("dashboard-routes")).toBeInTheDocument();
        expect(screen.queryByTestId("auth-routes")).not.toBeInTheDocument();
        expect(screen.queryByTestId("loading-page")).not.toBeInTheDocument();
    });
});