import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

import { MemoryRouter } from "react-router";
import Breadcrumb from "@web/shared/components/Breadcrumb";
import { useRoutes } from "@web/shared/contexts/RoutesContext";

// Mock
vi.mock("@web/shared/contexts/RoutesContext", () => ({
    useRoutes: vi.fn(),
}));

const mockedUseRoutes = vi.mocked(useRoutes);

// Fixtures
const breadcrumbs = [
    { id: "1", label: "Início", path: "/" },
    { id: "2", label: "Dispositivos", path: "/devices" },
    { id: "3", label: "Criar Dispositivos", path: "/devices/create" },
];

describe("Breadcrumb", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("não deve renderizar quando não houver breadcrumbs", () => {
        mockedUseRoutes.mockReturnValue({
            breadcrumbs: [],
        } as unknown as ReturnType<typeof useRoutes>);

        const { container } = render(
            <MemoryRouter>
                <Breadcrumb />
            </MemoryRouter>
        );

        expect(container).toBeEmptyDOMElement();
    });

    test("não deve renderizar quando houver apenas um breadcrumb", () => {
        mockedUseRoutes.mockReturnValue({
            breadcrumbs: [breadcrumbs[0]],
        } as ReturnType<typeof useRoutes>);

        const { container } = render(
            <MemoryRouter>
                <Breadcrumb />
            </MemoryRouter>
        );

        expect(container).toBeEmptyDOMElement();
    });

    test("deve renderizar os breadcrumbs anteriores como links", () => {
        mockedUseRoutes.mockReturnValue({
            breadcrumbs,
        } as ReturnType<typeof useRoutes>);

        render(
            <MemoryRouter>
                <Breadcrumb />
            </MemoryRouter>
        )

        expect(screen.getByRole("link", { name: "Início" }))
            .toHaveAttribute("href", "/");

        expect(screen.getByRole("link", { name: "Dispositivos" }))
            .toHaveAttribute("href", "/devices");
    });

    test("deve renderizar o último breadcrumb como página atual, sem link", () => {
        mockedUseRoutes.mockReturnValue({
            breadcrumbs,
        } as ReturnType<typeof useRoutes>);

        render(
            <MemoryRouter>
                <Breadcrumb />
            </MemoryRouter>
        )

        expect(screen.getByText("Criar Dispositivos")).toBeInTheDocument();

        expect(screen.queryByRole("link", { name: "Criar Dispositivos" }))
            .not.toHaveAttribute("href", "/devices/create");
    });

    test("deve renderizar separadores somente entre os breadcrumbs", () => {
        mockedUseRoutes.mockReturnValue({
            breadcrumbs,
        } as ReturnType<typeof useRoutes>);

        const { container } = render(
            <MemoryRouter>
                <Breadcrumb />
            </MemoryRouter>
        );

        expect(container.querySelectorAll("[data-slot='breadcrumb-separator']")).toHaveLength(2);
    });
});
