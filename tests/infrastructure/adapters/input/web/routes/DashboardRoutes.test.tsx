import { render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet } from "react-router";
import { describe, test, expect, vi } from "vitest";

import DashboardRoutes from "@web/routes/DashboardRoutes";

vi.mock("@web/shared/contexts/RoutesContext", () => ({
    useRoutes: () => ({
        routes: {
            ORGANIZATION: { path: "/organization" },
            LIST_DEVICES: { path: "/organization/devices" },
            CREATE_DEVICE: { path: "/organization/devices/create" },
            DETAIL_DEVICE: { path: "/organization/devices/:id" },
            LIST_ROOMS: { path: "/organization/rooms" },
            CREATE_ROOM: { path: "/organization/rooms/create" },
            DETAIL_ROOM: { path: "/organization/rooms/:id" },
            LIST_FLOORS: { path: "/organization/floors" },
            CREATE_FLOOR: { path: "/organization/floors/create" },
            DETAIL_FLOOR: { path: "/organization/floors/:id" },
            LIST_SECTIONS: { path: "/organization/sections" },
            CREATE_SECTION: { path: "/organization/sections/create" },
            DETAIL_SECTION: { path: "/organization/sections/:id" },
            LIST_CAMPUSES: { path: "/organization/campuses" },
            CREATE_CAMPUS: { path: "/organization/campuses/create" },
            DETAIL_CAMPUS: { path: "/organization/campuses/:id" },
        },
    }),
}));

vi.mock("@web/layouts/DashboardLayout", () => ({
    default: () => (
        <div data-testid="dashboard-layout">
            <Outlet />
        </div>
    ),
}));

vi.mock("@web/layouts/OrganizationLayout", () => ({
    default: () => (
        <div data-testid="organization-layout">
            <Outlet />
        </div>
    ),
}));

vi.mock("@web/pages/dashboard/HomePage", () => ({
    default: () => <div data-testid="home-page">Página de Início</div>,
}));

vi.mock("@web/pages/dashboard/OrganizationPage", () => ({
    default: () => (
        <div data-testid="organization-page">
            Página de Organização
        </div>
    ),
}));

vi.mock("@web/pages/NotFoundPage", () => ({
    default: () => (
        <div data-testid="not-found-page">Nada encontrado</div>
    ),
}));

describe("DashboardRoutes", () => {
    test("deve renderizar HomePage dentro do DashboardLayout", () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
        expect(screen.getByTestId("home-page")).toBeInTheDocument();
    });

    test("deve renderizar OrganizationPage dentro dos layouts correspondentes", () => {
        render(
            <MemoryRouter initialEntries={["/organization"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
        expect(screen.getByTestId("organization-layout")).toBeInTheDocument();
        expect(screen.getByTestId("organization-page")).toBeInTheDocument();
    });

    test("deve redirecionar rotas de autenticação para a página inicial", () => {
        render(
            <MemoryRouter initialEntries={["/auth/login"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.getByTestId("home-page")).toBeInTheDocument();
    });

    test("deve renderizar NotFoundPage ao acessar uma rota desconhecida", () => {
        render(
            <MemoryRouter initialEntries={["/rota/desconhecida"]}>
                <DashboardRoutes />
            </MemoryRouter>
        );

        expect(screen.queryByTestId("dashboard-layout")).not.toBeInTheDocument();
        expect(screen.getByTestId("not-found-page")).toBeInTheDocument();
    });
});