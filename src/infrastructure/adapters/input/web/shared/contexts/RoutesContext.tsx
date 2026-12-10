import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useCallback,
} from "react";

// Constants
import { ROUTES, type RouteItem } from "../constants/routes";

// Utils
import { hasGroupAccess } from "../utils/hasGroupAccess";
import {
  getRouteBreadcrumbs,
  type BreadcrumbItem,
} from "../utils/getRouteBreadcrumbs";

// Contexts
import { useUser } from "./UserContext";
import { useLocation } from "react-router";

type RoutesContextValueType = {
  routes: typeof ROUTES;

  allRoutes: RouteItem[];
  allowedRoutes: RouteItem[];
  sidebarRoutes: RouteItem[];
  quickAccessRoutes: RouteItem[];

  breadcrumbs: BreadcrumbItem[];

  canAccessRoute: () => boolean;
};

const RoutesContext = createContext<RoutesContextValueType | null>(null);

type RoutesProviderProps = {
  children: ReactNode;
};

export const RoutesProvider = ({ children }: RoutesProviderProps) => {
  const { pathname } = useLocation();

  const { groups } = useUser();

  const groupsNames = useMemo(
    () => groups.map((element) => element.name!),
    [groups],
  );

  const allRoutes = useMemo<RouteItem[]>(() => Object.values(ROUTES), []);

  const getAllowedRoutes = useCallback(() => {
    return allRoutes.filter((route) =>
      hasGroupAccess(groupsNames, route.allowList, route.blockList),
    );
  }, [allRoutes, groupsNames]);

  const getSidebarRoutes = useCallback(() => {
    return getAllowedRoutes().filter((route) => Boolean(route.nav));
  }, [getAllowedRoutes]);

  const getQuickAccessRoutes = useCallback(() => {
    return getAllowedRoutes().filter((route) => route.quick_access);
  }, [getAllowedRoutes]);

  const canAccessRoute = useCallback(() => {
    const route = allRoutes.find((route) => route.path === pathname);

    if (!route) return true;

    return hasGroupAccess(groupsNames, route.allowList, route.blockList);
  }, [allRoutes, groupsNames, pathname]);

  const allowedRoutes = useMemo(() => getAllowedRoutes(), [getAllowedRoutes]);
  const sidebarRoutes = useMemo(() => getSidebarRoutes(), [getSidebarRoutes]);
  const quickAccessRoutes = useMemo(
    () => getQuickAccessRoutes(),
    [getQuickAccessRoutes],
  );

  const breadcrumbs = useMemo(
    () => getRouteBreadcrumbs(pathname, allRoutes),
    [pathname, allRoutes],
  );

  return (
    <RoutesContext.Provider
      value={{
        routes: ROUTES,
        allRoutes,
        allowedRoutes,
        sidebarRoutes,
        quickAccessRoutes,
        breadcrumbs,
        canAccessRoute,
      }}
    >
      {children}
    </RoutesContext.Provider>
  );
};

export const useRoutes = () => {
  const context = useContext(RoutesContext);

  if (!context) {
    throw new Error("useRoutes deve ser utilizado dentro de RoutesProvider.");
  }

  return context;
};
