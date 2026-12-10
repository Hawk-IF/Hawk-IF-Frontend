import { renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import type { ReactNode } from "react";
import { describe, test, expect, vi, beforeEach } from "vitest";

import {
    RoutesProvider,
    useRoutes,
} from "@web/shared/contexts/RoutesContext";

import { useUser } from "@web/shared/contexts/UserContext";
import { ROUTES, type RouteItem } from "@web/shared/constants/routes";

import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";
import Group from "@/src/domain/entities/access/GroupEntity";

import { hasGroupAccess } from "@web/shared/utils/hasGroupAccess";
import { getRouteBreadcrumbs } from "@web/shared/utils/getRouteBreadcrumbs";

vi.mock("@web/shared/contexts/UserContext", () => ({
    useUser: vi.fn(),
}));

const mockedUseUser = vi.mocked(useUser);

const groups = [
    Group.reconstruct(undefined, GroupsTypes.TEACHER),
    Group.reconstruct(undefined, GroupsTypes.STUDENT),
];

function createWrapper(pathname = "/") {
    return ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[pathname]}>
            <RoutesProvider>{children}</RoutesProvider>
        </MemoryRouter>
    );
}

function renderRoutes(pathname = "/", userGroups = groups) {
    mockedUseUser.mockReturnValue({
        groups: userGroups,
    } as ReturnType<typeof useUser>);

    return renderHook(() => useRoutes(), {
        wrapper: createWrapper(pathname),
    });
}

describe("RoutesContext", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("deve lançar erro quando useRoutes for utilizado fora do RoutesProvider", () => {
        expect(() => renderHook(() => useRoutes())).toThrow(
            "useRoutes deve ser utilizado dentro de RoutesProvider."
        );
    });

    test("deve disponibilizar todas as rotas", () => {
        const { result } = renderRoutes();

        expect(result.current.routes).toBe(ROUTES);
        expect(result.current.allRoutes).toEqual(Object.values(ROUTES));
    });

    test("deve disponibilizar somente as rotas permitidas ao usuário", () => {
        const { result } = renderRoutes();

        expect(
            result.current.allowedRoutes.every((route) =>
                hasGroupAccess(
                    groups.map((group) => group.name!),
                    route.allowList,
                    route.blockList
                )
            )
        ).toBe(true);
    });

    test("deve disponibilizar somente as rotas de navegação lateral permitidas", () => {
        const { result } = renderRoutes();

        expect(
            result.current.sidebarRoutes.every(
                (route) =>
                    Boolean(route.nav) &&
                    result.current.allowedRoutes.includes(route)
            )
        ).toBe(true);
    });

    test("deve disponibilizar somente as rotas de acesso rápido permitidas", () => {
        const { result } = renderRoutes();

        expect(
            result.current.quickAccessRoutes.every(
                (route) =>
                    route.quick_access === true &&
                    result.current.allowedRoutes.includes(route)
            )
        ).toBe(true);
    });

    test("deve construir os breadcrumbs conforme a localização atual", () => {
        const routesList = Object.values(ROUTES) as RouteItem[]
        
        const route = routesList.find(
            (item) => item.breadcrumb
        );

        expect(route).toBeDefined();

        const { result } = renderRoutes(route!.path);

        expect(result.current.breadcrumbs).toEqual(
            getRouteBreadcrumbs(route!.path, Object.values(ROUTES))
        );
    });

    test("deve retornar true quando a rota atual não estiver cadastrada", () => {
        const { result } = renderRoutes("/rota-inexistente");

        expect(result.current.canAccessRoute()).toBe(true);
    });

    test("deve verificar a permissão de acesso à rota atual", () => {
        const route = Object.values(ROUTES)[0];

        const { result } = renderRoutes(route.path);

        expect(result.current.canAccessRoute()).toBe(
            hasGroupAccess(
                groups.map((group) => group.name!),
                route.allowList,
                route.blockList
            )
        );
    });
});