import { describe, expect, test } from "vitest";

import { getRouteBreadcrumbs } from "@web/shared/utils/getRouteBreadcrumbs";
import type { RouteItem } from "@web/shared/constants/routes";

describe("getRouteBreadcrumbs", () => {
    const routes: RouteItem[] = [
        {
            id: "home",
            path: "/",
            parentId: null,
            label: "Início",
            breadcrumb: true,
        },
        {
            id: "organization",
            path: "/organization",
            parentId: null,
            label: "Organização",
            breadcrumb: true,
        },
        {
            id: "campuses",
            path: "/organization/campuses",
            parentId: "organization",
            label: "Campi",
            breadcrumb: true,
        },
        {
            id: "campus-details",
            path: "/organization/campuses/1",
            parentId: "campuses",
            label: "Detalhes",
            breadcrumb: true,
        },
    ] as RouteItem[];

    test("deve retornar os breadcrumbs na ordem hierárquica", () => {
        expect(
            getRouteBreadcrumbs("/organization/campuses/1", routes)
        ).toEqual([
            {
                id: "organization",
                label: "Organização",
                path: "/organization",
            },
            {
                id: "campuses",
                label: "Campi",
                path: "/organization/campuses",
            },
            {
                id: "campus-details",
                label: "Detalhes",
                path: "/organization/campuses/1",
            },
        ]);
    });

    test("deve retornar apenas o breadcrumb da rota raiz", () => {
        expect(getRouteBreadcrumbs("/", routes)).toEqual([
            {
                id: "home",
                label: "Início",
                path: "/",
            },
        ]);
    });

    test("deve retornar array vazio quando a rota não existir", () => {
        expect(getRouteBreadcrumbs("/unknown", routes)).toEqual([]);
    });

    test("deve ignorar rotas sem breadcrumb", () => {
        const routesWithoutBreadcrumb: RouteItem[] = [
            {
                id: "home",
                path: "/",
                parentId: null,
                label: "Início",
                breadcrumb: false,
            },
            {
                id: "organization",
                path: "/organization",
                parentId: null,
                label: "Organização",
                breadcrumb: true,
            },
            {
                id: "campuses",
                path: "/organization/campuses",
                parentId: "organization",
                label: "Campi",
                breadcrumb: true,
            },
        ] as RouteItem[];

        expect(
            getRouteBreadcrumbs("/organization/campuses", routesWithoutBreadcrumb)
        ).toEqual([
            {
                id: "organization",
                label: "Organização",
                path: "/organization",
            },
            {
                id: "campuses",
                label: "Campi",
                path: "/organization/campuses",
            },
        ]);
    });

    test("deve retornar array vazio quando a rota possuir pai inexistente", () => {
        const routesWithMissingParent: RouteItem[] = [
            {
                id: "campuses",
                path: "/organization/campuses",
                parentId: "organization",
                label: "Campi",
                breadcrumb: true,
            },
        ] as RouteItem[];

        expect(
            getRouteBreadcrumbs("/organization/campuses", routesWithMissingParent)
        ).toEqual([]);
    });

    test("deve retornar array vazio quando houver ciclo na hierarquia", () => {
        const routesWithCycle: RouteItem[] = [
            {
                id: "organization",
                path: "/organization",
                parentId: "campuses",
                label: "Organização",
                breadcrumb: true,
            },
            {
                id: "campuses",
                path: "/organization/campuses",
                parentId: "organization",
                label: "Campi",
                breadcrumb: true,
            },
        ] as RouteItem[];

        expect(
            getRouteBreadcrumbs("/organization/campuses", routesWithCycle)
        ).toEqual([]);
    });
});
