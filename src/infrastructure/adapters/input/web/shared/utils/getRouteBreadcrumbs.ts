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
  const routeById = new Map<string, RouteItem>();
  let current: RouteItem | undefined;

  for (const route of routes) {
    routeById.set(route.id, route);

    if (matchPath({ path: route.path, end: true }, pathname)) {
      current = route;
    }
  }

  if (!current) return [];

  const breadcrumbs: BreadcrumbItem[] = [];
  const visited = new Set<string>();

  while (current) {
    if (visited.has(current.id)) return [];
    visited.add(current.id);

    if (current.breadcrumb) {
      breadcrumbs.push({
        id: current.id,
        label: current.label,
        path: current.path,
      });
    }

    if (current.parentId === null) break;

    current = routeById.get(current.parentId);
    if (!current) return [];
  }

  return breadcrumbs.reverse();
}
