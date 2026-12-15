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
            UPDATE_DEVICE: { path: "/organization/devices/:id/update" },
            LIST_ROOMS: { path: "/organization/rooms" },
            CREATE_ROOM: { path: "/organization/rooms/create" },
            DETAIL_ROOM: { path: "/organization/rooms/:id" },
            UPDATE_ROOM: { path: "/organization/rooms/:id/update" },
            LIST_FLOORS: { path: "/organization/floors" },
            CREATE_FLOOR: { path: "/organization/floors/create" },
            DETAIL_FLOOR: { path: "/organization/floors/:id" },
            UPDATE_FLOOR: { path: "/organization/floors/:id/update" },
            LIST_SECTIONS: { path: "/organization/sections" },
            CREATE_SECTION: { path: "/organization/sections/create" },
            DETAIL_SECTION: { path: "/organization/sections/:id" },
            UPDATE_SECTION: { path: "/organization/sections/:id/update" },
            LIST_CAMPUSES: { path: "/organization/campuses" },
            CREATE_CAMPUS: { path: "/organization/campuses/create" },
            DETAIL_CAMPUS: { path: "/organization/campuses/:id" },
            UPDATE_CAMPUS: { path: "/organization/campuses/:id/update" },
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
        <div data-testid="organization-page">Página de Organização</div>
    ),
}));

// Devices
vi.mock("@web/pages/dashboard/devices/ListDevicesPage", () => ({
    default: () => <div data-testid="list-devices-page">Listar Dispositivos</div>,
}));
vi.mock("@web/pages/dashboard/devices/CreateDevicePage", () => ({
    default: () => <div data-testid="create-device-page">Criar Dispositivo</div>,
}));
vi.mock("@web/pages/dashboard/devices/DetailDevicePage", () => ({
    default: () => <div data-testid="detail-device-page">Detalhe Dispositivo</div>,
}));
vi.mock("@web/pages/dashboard/devices/UpdateDevicePage", () => ({
    default: () => <div data-testid="update-device-page">Atualizar Dispositivo</div>,
}));

// Rooms
vi.mock("@web/pages/dashboard/rooms/ListRoomsPage", () => ({
    default: () => <div data-testid="list-rooms-page">Listar Salas</div>,
}));
vi.mock("@web/pages/dashboard/rooms/CreateRoomPage", () => ({
    default: () => <div data-testid="create-room-page">Criar Sala</div>,
}));
vi.mock("@web/pages/dashboard/rooms/DetailRoomPage", () => ({
    default: () => <div data-testid="detail-room-page">Detalhe Sala</div>,
}));
vi.mock("@web/pages/dashboard/rooms/UpdateRoomPage", () => ({
    default: () => <div data-testid="update-room-page">Atualizar Sala</div>,
}));

// Floors
vi.mock("@web/pages/dashboard/floors/ListFloorsPage", () => ({
    default: () => <div data-testid="list-floors-page">Listar Andares</div>,
}));
vi.mock("@web/pages/dashboard/floors/CreateFloorPage", () => ({
    default: () => <div data-testid="create-floor-page">Criar Andar</div>,
}));
vi.mock("@web/pages/dashboard/floors/DetailFloorPage", () => ({
    default: () => <div data-testid="detail-floor-page">Detalhe Andar</div>,
}));
vi.mock("@web/pages/dashboard/floors/UpdateFloorPage", () => ({
    default: () => <div data-testid="update-floor-page">Atualizar Andar</div>,
}));

// Sections
vi.mock("@web/pages/dashboard/sections/ListSectionsPage", () => ({
    default: () => <div data-testid="list-sections-page">Listar Seções</div>,
}));
vi.mock("@web/pages/dashboard/sections/CreateSectionPage", () => ({
    default: () => <div data-testid="create-section-page">Criar Seção</div>,
}));
vi.mock("@web/pages/dashboard/sections/DetailSectionPage", () => ({
    default: () => <div data-testid="detail-section-page">Detalhe Seção</div>,
}));
vi.mock("@web/pages/dashboard/sections/UpdateSectionPage", () => ({
    default: () => <div data-testid="update-section-page">Atualizar Seção</div>,
}));

// Campuses
vi.mock("@web/pages/dashboard/campuses/ListCampusesPage", () => ({
    default: () => <div data-testid="list-campuses-page">Listar Campi</div>,
}));
vi.mock("@web/pages/dashboard/campuses/CreateCampusPage", () => ({
    default: () => <div data-testid="create-campus-page">Criar Campus</div>,
}));
vi.mock("@web/pages/dashboard/campuses/DetailCampusPage", () => ({
    default: () => <div data-testid="detail-campus-page">Detalhe Campus</div>,
}));
vi.mock("@web/pages/dashboard/campuses/UpdateCampusPage", () => ({
    default: () => <div data-testid="update-campus-page">Atualizar Campus</div>,
}));

vi.mock("@web/pages/NotFoundPage", () => ({
    default: () => <div data-testid="not-found-page">Nada encontrado</div>,
}));

describe("DashboardRoutes", () => {
    test("deve renderizar HomePage dentro do DashboardLayout", () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <DashboardRoutes />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
        expect(screen.getByTestId("home-page")).toBeInTheDocument();
    });

    test("deve renderizar OrganizationPage dentro dos layouts correspondentes", () => {
        render(
            <MemoryRouter initialEntries={["/organization"]}>
                <DashboardRoutes />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
        expect(screen.getByTestId("organization-layout")).toBeInTheDocument();
        expect(screen.getByTestId("organization-page")).toBeInTheDocument();
    });

    test.each([
        ["/organization/devices", "list-devices-page"],
        ["/organization/devices/create", "create-device-page"],
        ["/organization/devices/123", "detail-device-page"],
        ["/organization/devices/123/update", "update-device-page"],
        ["/organization/rooms", "list-rooms-page"],
        ["/organization/rooms/create", "create-room-page"],
        ["/organization/rooms/123", "detail-room-page"],
        ["/organization/rooms/123/update", "update-room-page"],
        ["/organization/floors", "list-floors-page"],
        ["/organization/floors/create", "create-floor-page"],
        ["/organization/floors/123", "detail-floor-page"],
        ["/organization/floors/123/update", "update-floor-page"],
        ["/organization/sections", "list-sections-page"],
        ["/organization/sections/create", "create-section-page"],
        ["/organization/sections/123", "detail-section-page"],
        ["/organization/sections/123/update", "update-section-page"],
        ["/organization/campuses", "list-campuses-page"],
        ["/organization/campuses/create", "create-campus-page"],
        ["/organization/campuses/123", "detail-campus-page"],
        ["/organization/campuses/123/update", "update-campus-page"],
    ])(
        "deve renderizar a rota %s dentro de DashboardLayout e OrganizationLayout",
        (path, testId) => {
            render(
                <MemoryRouter initialEntries={[path]}>
                    <DashboardRoutes />
                </MemoryRouter>,
            );

            expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
            expect(screen.getByTestId("organization-layout")).toBeInTheDocument();
            expect(screen.getByTestId(testId)).toBeInTheDocument();
        },
    );

    test("deve redirecionar rotas de autenticação para a página inicial", () => {
        render(
            <MemoryRouter initialEntries={["/auth/login"]}>
                <DashboardRoutes />
            </MemoryRouter>,
        );

        expect(screen.getByTestId("home-page")).toBeInTheDocument();
    });

    test("deve renderizar NotFoundPage ao acessar uma rota desconhecida", () => {
        render(
            <MemoryRouter initialEntries={["/rota/desconhecida"]}>
                <DashboardRoutes />
            </MemoryRouter>,
        );

        expect(screen.queryByTestId("dashboard-layout")).not.toBeInTheDocument();
        expect(screen.getByTestId("not-found-page")).toBeInTheDocument();
    });
});