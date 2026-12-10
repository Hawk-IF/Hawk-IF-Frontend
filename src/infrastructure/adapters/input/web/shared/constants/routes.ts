// Lucide Icons
import { type LucideIcon, House, Settings, UserRoundGroup } from "lucide-react";

// Types
import type { AccessControl } from "../types/access.types";

export type RouteItemBreadcrumb = {
  label: string;
};

type RouteItemNav = {
  label: string;
  icon: LucideIcon;
};

export type RouteItem = AccessControl & {
  id: string;
  path: string;
  nav?: RouteItemNav;
  parentId: string | null;
  breadcrumb?: RouteItemBreadcrumb;
  quick_access: boolean;
};

export const ROUTES = {
  LOGIN: {
    id: "auth.login",
    path: "/auth/login",
    allowList: "*",
    blockList: null,
    parentId: null,
    quick_access: false,
  },
  REGISTER: {
    id: "auth.register",
    path: "/auth/register",
    allowList: "*",
    blockList: null,
    parentId: null,
    quick_access: false,
  },
  HOME: {
    id: "dashboard.home",
    path: "/",
    allowList: "*",
    blockList: null,
    nav: {
      label: "Início",
      icon: House,
    },
    breadcrumb: {
      label: "Início",
    },
    parentId: null,
    quick_access: false,
  },
  ORGANIZATION: {
    id: "dashboard.organization",
    path: "/organization",
    allowList: "*",
    blockList: null,
    nav: {
      label: "Organização",
      icon: UserRoundGroup,
    },
    breadcrumb: {
      label: "Organização",
    },
    parentId: null,
    quick_access: true,
  },
  SETTINGS: {
    id: "dashboard.settings",
    path: "/settings",
    allowList: "*",
    blockList: null,
    nav: {
      label: "Configurações",
      icon: Settings,
    },
    breadcrumb: {
      label: "Configurações",
    },
    parentId: null,
    quick_access: true,
  },
} as const satisfies Record<string, RouteItem>;
