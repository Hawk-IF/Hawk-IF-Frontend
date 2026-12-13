import { useRoutes } from "@web/shared/contexts/RoutesContext";
import { useNavigate } from "react-router";
import { AccessCard } from "@web/features/organization/components/AccessCard";
import { AccessSection } from "@web/features/organization/components/AccessSection";

export default function OrganizationPage() {
  const { routes } = useRoutes();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-10">
      <AccessSection title="Equipamentos">
        <AccessCard
          title={routes.LIST_DEVICES.label}
          description={routes.LIST_DEVICES.description}
          icon={routes.LIST_DEVICES.icon}
          onClick={() => navigate(routes.LIST_DEVICES.path)}
        />
      </AccessSection>

      <AccessSection title="Campus">
        <AccessCard
          title={routes.LIST_ROOMS.label}
          description={routes.LIST_ROOMS.description}
          icon={routes.LIST_ROOMS.icon}
          onClick={() => navigate(routes.LIST_ROOMS.path)}
        />

        <AccessCard
          title={routes.LIST_SECTIONS.label}
          description={routes.LIST_SECTIONS.description}
          icon={routes.LIST_SECTIONS.icon}
          onClick={() => navigate(routes.LIST_SECTIONS.path)}
        />

        <AccessCard
          title={routes.LIST_FLOORS.label}
          description={routes.LIST_FLOORS.description}
          icon={routes.LIST_FLOORS.icon}
          onClick={() => navigate(routes.LIST_FLOORS.path)}
        />
      </AccessSection>

      <AccessSection title="Instituição">
        <AccessCard
          title={routes.LIST_CAMPUSES.label}
          description={routes.LIST_CAMPUSES.description}
          icon={routes.LIST_CAMPUSES.icon}
          onClick={() => navigate(routes.LIST_CAMPUSES.path)}
        />
      </AccessSection>
    </div>
  );
}
