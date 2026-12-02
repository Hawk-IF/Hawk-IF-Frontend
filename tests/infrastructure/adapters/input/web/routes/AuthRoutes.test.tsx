import { render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet } from "react-router";
import { describe, test, expect, vi } from "vitest";

import AuthRoutes from "@web/routes/AuthRoutes";

vi.mock("@web/layouts/AuthLayout", () => ({
    default: () => (
        <div data-testid="auth-layout">
            <Outlet />
        </div>
    ),
}));

vi.mock("@web/pages/auth/LoginPage", () => ({
    default: () => <div data-testid="login-page">Página de Login</div>,
}));

vi.mock("@web/pages/auth/RegisterPage", () => ({
    default: () => <div data-testid="register-page">Página de Cadastro</div>,
}));

describe("AuthRoutes", () => {
    test("deve renderizar LoginPage dentro do AuthLayout ao acessar /auth/login", () => {
        render(
            <MemoryRouter initialEntries={["/auth/login"]}>
                <AuthRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("auth-layout")).toBeInTheDocument();
        expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });

    test("deve renderizar RegisterPage dentro do AuthLayout ao acessar /auth/register", () => {
        render(
            <MemoryRouter initialEntries={["/auth/register"]}>
                <AuthRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("auth-layout")).toBeInTheDocument();
        expect(screen.getByTestId("register-page")).toBeInTheDocument();
    });

    test("deve redirecionar /auth para /auth/login", () => {
        render(
            <MemoryRouter initialEntries={["/auth"]}>
                <AuthRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });

    test("deve redirecionar qualquer rota desconhecida (*) para /auth/login", () => {
        render(
            <MemoryRouter initialEntries={["/dashboard/perfil"]}>
                <AuthRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("login-page")).toBeInTheDocument();
        expect(screen.queryByTestId("register-page")).not.toBeInTheDocument();
    });
});
