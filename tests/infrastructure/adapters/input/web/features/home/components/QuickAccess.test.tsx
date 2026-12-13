import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, test, expect, vi, beforeEach } from "vitest";
import type { SetStateAction } from "react";
import { House, Building2, Users } from "lucide-react";

import QuickAccess from "@web/features/home/components/QuickAccess";
import { useRoutes } from "@web/shared/contexts/RoutesContext";
import { useLocalStorage } from "@web/shared/contexts/LocalStorageContext";

vi.mock("@web/shared/contexts/RoutesContext", () => ({
    useRoutes: vi.fn(),
}));

vi.mock("@web/shared/contexts/LocalStorageContext", () => ({
    useLocalStorage: vi.fn(),
}));

const mockedUseRoutes = vi.mocked(useRoutes);
const mockedUseLocalStorage = vi.mocked(useLocalStorage);

type QuickAccessIds = (string | null)[];

const routes = [
    { id: "home", path: "/", label: "Início", icon: House },
    { id: "organization", path: "/organization", label: "Organização", icon: Building2 },
    { id: "users", path: "/users", label: "Usuários", icon: Users },
];

const mockSetQuickAccessIds = vi.fn<
    (value: SetStateAction<QuickAccessIds>) => void
>();

function renderQuickAccess() {
    return render(
        <MemoryRouter>
            <QuickAccess />
        </MemoryRouter>,
    );
}

describe("QuickAccess", () => {
    beforeEach(() => {
        vi.clearAllMocks();

        mockedUseRoutes.mockReturnValue({
            quickAccessRoutes: routes,
        } as ReturnType<typeof useRoutes>);

        mockedUseLocalStorage.mockReturnValue({
            quickAccessIds: [],
            setQuickAccessIds: mockSetQuickAccessIds,
            clearAllStorage: vi.fn(),
            removeQuickAccessIds: vi.fn()
        } as ReturnType<typeof useLocalStorage>);
    });

    test("deve exibir os atalhos selecionados como links", () => {
        mockedUseLocalStorage.mockReturnValue({
            quickAccessIds: ["home", "organization"],
            setQuickAccessIds: mockSetQuickAccessIds,
            clearAllStorage: vi.fn(),
            removeQuickAccessIds: vi.fn()
        } as ReturnType<typeof useLocalStorage>);

        renderQuickAccess();

        expect(screen.getByRole("link", { name: /Início/ })).toHaveAttribute("href", "/");
        expect(screen.getByRole("link", { name: /Organização/ })).toHaveAttribute(
            "href",
            "/organization",
        );
    });

    test("deve adicionar um atalho em um espaço vazio", async () => {
        const user = userEvent.setup();

        renderQuickAccess();

        await user.click(
            screen.getAllByRole("button", { name: "Adicionar atalho" })[0],
        );

        await user.click(await screen.findByRole("option", { name: /Início/ }));

        expect(mockSetQuickAccessIds).toHaveBeenCalledOnce();

        const update = mockSetQuickAccessIds.mock.calls[0][0] as (
            previous: QuickAccessIds
        ) => QuickAccessIds;

        expect(update([])).toEqual(["home", null, null, null]);
    });

    test("deve substituir o atalho existente no espaço selecionado", async () => {
        const user = userEvent.setup();

        mockedUseLocalStorage.mockReturnValue({
            quickAccessIds: ["home"],
            setQuickAccessIds: mockSetQuickAccessIds,
            clearAllStorage: vi.fn(),
            removeQuickAccessIds: vi.fn()
        } as ReturnType<typeof useLocalStorage>);

        renderQuickAccess();

        await user.click(
            screen.getByRole("button", { name: "Editar atalho" }),
        );

        await user.click(
            await screen.findByRole("option", { name: /Organização/ }),
        );

        const update = mockSetQuickAccessIds.mock.calls[0][0] as (
            previous: QuickAccessIds
        ) => QuickAccessIds;

        expect(update(["home"])).toEqual([
            "organization",
            null,
            null,
            null,
        ]);
    });

    test("deve trocar a posição quando selecionar um atalho já utilizado", async () => {
        const user = userEvent.setup();

        mockedUseLocalStorage.mockReturnValue({
            quickAccessIds: ["home", "organization"],
            setQuickAccessIds: mockSetQuickAccessIds,
            clearAllStorage: vi.fn(),
            removeQuickAccessIds: vi.fn()
        } as ReturnType<typeof useLocalStorage>);

        renderQuickAccess();

        await user.click(
            screen.getAllByRole("button", { name: "Editar atalho" })[0],
        );

        await user.click(
            await screen.findByRole("option", { name: /Organização/ }),
        );

        const update = mockSetQuickAccessIds.mock.calls[0][0] as (
            previous: QuickAccessIds
        ) => QuickAccessIds;

        expect(update(["home", "organization"])).toEqual([
            "organization",
            "home",
            null,
            null,
        ]);
    });
});