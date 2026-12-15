import { useNavigate } from "react-router";
import type { LucideIcon } from "lucide-react";

import ListingAction from "@web/shared/components/Listing/ListingAction";

type ListingActionsProps = {
  actions: {
    label: string;
    route: string | null;
    icon: LucideIcon;
  }[];
};

const ListingActions = ({ actions }: ListingActionsProps) => {
  const navigate = useNavigate();

  return (
    <>
      {actions.map(({ label, route, icon }) => (
        <ListingAction
          key={label}
          icon={icon}
          label={label}
          onClick={route ? () => navigate(route) : null}
        />
      ))}
    </>
  );
};

export default ListingActions;
