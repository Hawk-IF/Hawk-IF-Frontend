import HeaderPage from "@web/shared/components/HeaderPage";
import { Outlet, useLocation, matchPath } from "react-router";
import { useRoutes } from "@web/shared/contexts/RoutesContext";
import type { RouteItem } from "@web/shared/constants/routes";

const OrganizationLayout = () => {
  const { allRoutes } = useRoutes();
  const { pathname } = useLocation();

  const routeHeader: RouteItem | null =
    allRoutes.find((route) =>
      matchPath({ path: route.path, end: true }, pathname),
    ) ?? null;

  return (
    <div className="flex flex-col gap-10">
      {routeHeader && (
        <HeaderPage
          title={routeHeader.label}
          icon={routeHeader.icon}
          paragraph={routeHeader.description}
        />
      )}

      <Outlet />
    </div>
  );
};

export default OrganizationLayout;
