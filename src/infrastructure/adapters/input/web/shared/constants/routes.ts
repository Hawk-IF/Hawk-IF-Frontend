// Lucide Icons
import {
  type LucideIcon,
  House,
  Settings,
  UsersRound,
  LogIn,
  UserPlus,
  DoorOpen,
  Building2,
  Cpu,
  Layers,
  Building,
} from "lucide-react";

// Types
import type { AccessControl } from "../types/access.types";

export type RouteItem = AccessControl & {
  id: string;
  path: string;
  parentId: string | null;
  label: string;
  description?: string;
  icon: LucideIcon;
  nav: boolean;
  breadcrumb: boolean;
  quick_access: boolean;
};

const AUTH_ROUTES = {
  LOGIN: {
    id: "auth.login",
    path: "/auth/login",
    allowList: "*",
    blockList: null,
    label: "Entrar",
    description: "Acesse sua conta para utilizar o sistema.",
    icon: LogIn,
    parentId: null,
    nav: false,
    breadcrumb: false,
    quick_access: false,
  },
  REGISTER: {
    id: "auth.register",
    path: "/auth/register",
    allowList: "*",
    blockList: null,
    parentId: null,
    label: "Cadastrar",
    description: "Crie uma nova conta para acessar a plataforma.",
    icon: UserPlus,
    nav: false,
    breadcrumb: false,
    quick_access: false,
  },
} as const satisfies Record<string, RouteItem>;

const MAIN_ROUTES = {
  HOME: {
    id: "dashboard.home",
    path: "/",
    allowList: "*",
    blockList: null,
    label: "Início",
    description: "Visão geral e atalhos principais do sistema.",
    icon: House,
    parentId: null,
    nav: true,
    breadcrumb: true,
    quick_access: false,
  },
  ORGANIZATION: {
    id: "dashboard.organization",
    path: "/organization",
    allowList: "*",
    blockList: null,
    label: "Organização",
    description:
      "Central de gestão da estrutura física e do inventário do sistema.",
    icon: UsersRound,
    parentId: null,
    nav: true,
    breadcrumb: true,
    quick_access: true,
  },
  SETTINGS: {
    id: "dashboard.settings",
    path: "/settings",
    allowList: "*",
    blockList: null,
    label: "Configurações",
    description:
      "Gerencie as preferências gerais e configurações da sua conta.",
    icon: Settings,
    parentId: null,
    nav: true,
    breadcrumb: true,
    quick_access: true,
  },
} as const satisfies Record<string, RouteItem>;

const ROOM_ROUTES = {
  LIST_ROOMS: {
    id: "dashboard.organization.list_rooms",
    path: "/organization/rooms",
    allowList: "*",
    blockList: null,
    label: "Salas",
    description:
      "Consulte e gerencie todas as salas cadastradas na instituição.",
    icon: DoorOpen,
    parentId: "dashboard.organization",
    nav: false,
    breadcrumb: true,
    quick_access: true,
  },
  CREATE_ROOM: {
    id: "dashboard.organization.create_room",
    path: "/organization/rooms/create",
    allowList: "*",
    blockList: null,
    label: "Cadastrar Sala",
    description:
      "Registre uma nova sala e vincule-a a um andar correspondente.",
    icon: DoorOpen,
    parentId: "dashboard.organization.list_rooms",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  DETAIL_ROOM: {
    id: "dashboard.organization.detail_room",
    path: "/organization/rooms/:id",
    allowList: "*",
    blockList: null,
    label: "Detalhes da Sala",
    description:
      "Visualize os dados estruturais e os dispositivos vinculados à sala.",
    icon: DoorOpen,
    parentId: "dashboard.organization.list_rooms",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  UPDATE_ROOM: {
    id: "dashboard.organization.update_room",
    path: "/organization/rooms/:id/edit",
    allowList: "*",
    blockList: null,
    label: "Atualizar Sala",
    description: "Modifique as informações cadastrais e vínculos desta sala.",
    icon: DoorOpen,
    parentId: "dashboard.organization.detail_room",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
} as const satisfies Record<string, RouteItem>;

const FLOOR_ROUTES = {
  LIST_FLOORS: {
    id: "dashboard.organization.list_floors",
    path: "/organization/floors",
    allowList: "*",
    blockList: null,
    label: "Andares",
    description: "Consulte e gerencie os andares ou pavimentos dos blocos.",
    icon: Layers,
    parentId: "dashboard.organization",
    nav: false,
    breadcrumb: true,
    quick_access: true,
  },
  CREATE_FLOOR: {
    id: "dashboard.organization.create_floor",
    path: "/organization/floors/create",
    allowList: "*",
    blockList: null,
    label: "Cadastrar Andar",
    description: "Registre um novo andar e vincule-o a um bloco existente.",
    icon: Layers,
    parentId: "dashboard.organization.list_floors",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  DETAIL_FLOOR: {
    id: "dashboard.organization.detail_floor",
    path: "/organization/floors/:id",
    allowList: "*",
    blockList: null,
    label: "Detalhes do Andar",
    description:
      "Visualize os dados cadastrais e as salas pertencentes a este andar.",
    icon: Layers,
    parentId: "dashboard.organization.list_floors",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  UPDATE_FLOOR: {
    id: "dashboard.organization.update_floor",
    path: "/organization/floors/:id/edit",
    allowList: "*",
    blockList: null,
    label: "Atualizar Andar",
    description: "Modifique as informações cadastrais e o vínculo deste andar.",
    icon: Layers,
    parentId: "dashboard.organization.detail_floor",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
} as const satisfies Record<string, RouteItem>;

const SECTION_ROUTES = {
  LIST_SECTIONS: {
    id: "dashboard.organization.list_sections",
    path: "/organization/sections",
    allowList: "*",
    blockList: null,
    label: "Blocos",
    description:
      "Consulte e gerencie os blocos estruturais cadastrados nos campi.",
    icon: Building,
    parentId: "dashboard.organization",
    nav: false,
    breadcrumb: true,
    quick_access: true,
  },
  CREATE_SECTION: {
    id: "dashboard.organization.create_section",
    path: "/organization/sections/create",
    allowList: "*",
    blockList: null,
    label: "Cadastrar Bloco",
    description:
      "Registre um novo bloco e vincule-o a um campus correspondente.",
    icon: Building,
    parentId: "dashboard.organization.list_sections",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  DETAIL_SECTION: {
    id: "dashboard.organization.detail_section",
    path: "/organization/sections/:id",
    allowList: "*",
    blockList: null,
    label: "Detalhes do Bloco",
    description: "Visualize os dados estruturais, andares e salas deste bloco.",
    icon: Building,
    parentId: "dashboard.organization.list_sections",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  UPDATE_SECTION: {
    id: "dashboard.organization.update_section",
    path: "/organization/sections/:id/edit",
    allowList: "*",
    blockList: null,
    label: "Atualizar Bloco",
    description: "Modifique as informações cadastrais e o vínculo deste bloco.",
    icon: Building,
    parentId: "dashboard.organization.detail_section",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
} as const satisfies Record<string, RouteItem>;

const CAMPUS_ROUTES = {
  LIST_CAMPUSES: {
    id: "dashboard.organization.list_campuses",
    path: "/organization/campuses",
    allowList: "*",
    blockList: null,
    label: "Campi",
    description: "Consulte e gerencie todos os campi da instituição.",
    icon: Building2,
    parentId: "dashboard.organization",
    nav: false,
    breadcrumb: true,
    quick_access: true,
  },
  CREATE_CAMPUS: {
    id: "dashboard.organization.create_campus",
    path: "/organization/campuses/create",
    allowList: "*",
    blockList: null,
    label: "Cadastrar Campus",
    description:
      "Registre um novo campus na estrutura organizacional da instituição.",
    icon: Building2,
    parentId: "dashboard.organization.list_campuses",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  DETAIL_CAMPUS: {
    id: "dashboard.organization.detail_campus",
    path: "/organization/campuses/:id",
    allowList: "*",
    blockList: null,
    label: "Detalhes do Campus",
    description:
      "Visualize os dados cadastrais e os blocos pertencentes ao campus.",
    icon: Building2,
    parentId: "dashboard.organization.list_campuses",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  UPDATE_CAMPUS: {
    id: "dashboard.organization.update_campus",
    path: "/organization/campuses/:id/edit",
    allowList: "*",
    blockList: null,
    label: "Atualizar Campus",
    description:
      "Modifique as informações cadastrais e estruturais deste campus.",
    icon: Building2,
    parentId: "dashboard.organization.detail_campus",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
} as const satisfies Record<string, RouteItem>;

const DEVICE_ROUTES = {
  LIST_DEVICES: {
    id: "dashboard.organization.list_devices",
    path: "/organization/devices",
    allowList: "*",
    blockList: null,
    label: "Dispositivos",
    description:
      "Monitore e gerencie todos os dispositivos vinculados à instituição.",
    icon: Cpu,
    parentId: "dashboard.organization",
    nav: false,
    breadcrumb: true,
    quick_access: true,
  },
  CREATE_DEVICE: {
    id: "dashboard.organization.create_device",
    path: "/organization/devices/create",
    allowList: "*",
    blockList: null,
    label: "Cadastrar Dispositivo",
    description: "Registre um novo dispositivo e associe-o a um espaço físico.",
    icon: Cpu,
    parentId: "dashboard.organization.list_devices",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  DETAIL_DEVICE: {
    id: "dashboard.organization.detail_device",
    path: "/organization/devices/:id",
    allowList: "*",
    blockList: null,
    label: "Detalhes do Dispositivo",
    description:
      "Visualize o status operacional, configurações e histórico do dispositivo.",
    icon: Cpu,
    parentId: "dashboard.organization.list_devices",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
  UPDATE_DEVICE: {
    id: "dashboard.organization.update_device",
    path: "/organization/devices/:id/edit",
    allowList: "*",
    blockList: null,
    label: "Atualizar Dispositivo",
    description:
      "Modifique as informações, localização e configurações do dispositivo.",
    icon: Cpu,
    parentId: "dashboard.organization.detail_device",
    nav: false,
    breadcrumb: true,
    quick_access: false,
  },
} as const satisfies Record<string, RouteItem>;

export const ROUTES = {
  ...AUTH_ROUTES,
  ...MAIN_ROUTES,
  ...ROOM_ROUTES,
  ...FLOOR_ROUTES,
  ...SECTION_ROUTES,
  ...CAMPUS_ROUTES,
  ...DEVICE_ROUTES,
} as const satisfies Record<string, RouteItem>;
