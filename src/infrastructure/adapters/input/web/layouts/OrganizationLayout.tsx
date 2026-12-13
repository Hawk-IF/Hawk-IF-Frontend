import HeaderPage from "@web/shared/components/HeaderPage";
import { Outlet } from "react-router";
import { useRoutes } from "@web/shared/contexts/RoutesContext";
import { useLocation } from "react-router";
import type { RouteItem } from "@web/shared/constants/routes";

const OrganizationLayout = () => {
  const { allRoutes } = useRoutes();
  const { pathname } = useLocation();

  const routeHeader: null | RouteItem =
    allRoutes.find((route) => route.path === pathname) ?? null;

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
