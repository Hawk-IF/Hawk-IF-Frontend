import { render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet } from "react-router";
import { describe, test, expect, vi } from "vitest";

import DashboardRoutes from "@web/routes/DashboardRoutes";

vi.mock("@web/layouts/DashboardLayout", () => ({
    default: () => (
        <div data-testid="dashboard-layout">
            <Outlet />
        </div>
    ),
}));

vi.mock("@web/pages/dashboard/HomePage", () => ({
    default: () => <div data-testid="home-page">Página de Início</div>,
}));

vi.mock("@web/pages/NotFoundPage", () => ({
    default: () => <div data-testid="not-found-page">Nada encontrado</div>,
}));

describe("DashboardRoutes", () => {
    test("deve renderizar HomePage dentro do DashboardLayout ao acessar /", () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
        expect(screen.getByTestId("home-page")).toBeInTheDocument();
    });

    test("deve redirecionar /auth/* para /", () => {
        render(
            <MemoryRouter initialEntries={["/auth/login"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("home-page")).toBeInTheDocument();
    });

    test("deve renderizar NotFoundPage ao acessar alguma rota desconhecida (*)", () => {
        render(
            <MemoryRouter initialEntries={["/rota/desconhecida"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.queryByTestId("home-layout")).not.toBeInTheDocument();
        expect(screen.queryByTestId("home-page")).not.toBeInTheDocument();
        expect(screen.getByTestId("not-found-page")).toBeInTheDocument();
    });
});
