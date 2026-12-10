import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { Home, ChartColumn, UserRoundGroup } from "lucide-react";

import SideBar from "@web/shared/components/SideBar/SideBar";
import { useRoutes } from "@web/shared/contexts/RoutesContext";
import { SidebarProvider } from "@web/shared/components/ui/sidebar";

// Mocks
vi.mock("@web/shared/contexts/RoutesContext", () => ({
    useRoutes: vi.fn(),
}));

vi.mock("@web/shared/components/Can", () => ({
    default: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock("@web/shared/components/Logo", () => ({
    default: () => <div>Logo</div>,
}));

vi.mock("@web/shared/components/SideBar/UserProfile", () => ({
    default: () => <div>UserProfile</div>,
}));

vi.mock("@web/shared/components/SideBar/SideBarMenuButton", () => ({
    default: () => <button>Menu</button>,
}));

const mockedUseRoutes = vi.mocked(useRoutes);

// Fixtures
const sidebarRoutes = [
    {
        id: "1",
        path: "/",
        nav: {
            label: "Início",
            icon: Home,
        },
    },
    {
        id: "2",
        path: "/organization",
        nav: {
            label: "Organização",
            icon: UserRoundGroup,
        },
    },
    {
        id: "3",
        path: "/devices",
        nav: {
            label: "Dispositivos",
            icon: ChartColumn,
        },
    },
];

function renderSideBar(pathname = "/") {
    mockedUseRoutes.mockReturnValue({
        sidebarRoutes,
    } as ReturnType<typeof useRoutes>);

    return render(
        <MemoryRouter initialEntries={[pathname]}>
            <SidebarProvider>
                <SideBar />
            </SidebarProvider>
        </MemoryRouter>
    );
}

describe("SideBar", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve renderizar os itens de navegação", () => {
        renderSideBar();

        expect(screen.getByRole("link", { name: "Início" }))
            .toHaveAttribute("href", "/");

        expect(screen.getByRole("link", { name: "Organização" }))
            .toHaveAttribute("href", "/organization");

        expect(screen.getByRole("link", { name: "Dispositivos" }))
            .toHaveAttribute("href", "/devices");
    });

    test("deve marcar como ativo o item correspondente à rota atual", () => {
        renderSideBar("/organization");

        const activeLink = screen.getByRole("link", {
            name: "Organização",
        });

        expect(activeLink).toHaveAttribute("data-active", "true");
    });
});
