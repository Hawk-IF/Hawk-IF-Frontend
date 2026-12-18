import { matchPath } from "react-router";
import type { RouteItem } from "@web/shared/constants/routes";

export type BreadcrumbItem = {
  id: string;
  label: string;
  path: string;
};

export function getRouteBreadcrumbs(
  pathname: string,
  routes: RouteItem[],
): BreadcrumbItem[] {
  const matchedRoutes = routes
    .filter((route) => matchPath({ path: route.path, end: true }, pathname))
    .sort((a, b) => {
      const getStaticSegments = (path: string) =>
        path.split("/").filter((segment) => segment && !segment.startsWith(":"))
          .length;

      return getStaticSegments(b.path) - getStaticSegments(a.path);
    });

  const current = matchedRoutes[0];

  if (!current) return [];

  const routeById = new Map(routes.map((route) => [route.id, route]));

  const breadcrumbs: BreadcrumbItem[] = [];
  const visited = new Set<string>();

  let route: RouteItem | undefined = current;

  while (route) {
    if (visited.has(route.id)) return [];
    visited.add(route.id);

    if (route.breadcrumb) {
      breadcrumbs.push({
        id: route.id,
        label: route.label,
        path: route.path,
      });
    }

    if (route.parentId === null) break;

    route = routeById.get(route.parentId);

    if (!route) return [];
  }

  return breadcrumbs.reverse();
}
