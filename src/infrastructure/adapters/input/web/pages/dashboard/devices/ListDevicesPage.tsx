import { Listing } from "@web/shared/components/Listing/Listing";

import { DevicesFiltersSchema } from "@web/features/devices/schemas/DevicesSchema";

import {
  DevicesFiltersDefaultValues,
  DevicesColumns,
} from "@web/features/devices/constants/ListDevices";

import type {
  DevicesFiltersInput,
  DevicesFiltersOutput,
} from "@web/features/devices/schemas/DevicesSchema";

import type { DeviceListItem } from "@web/features/devices/constants/ListDevices";

import { DevicesFilters } from "@web/features/devices/components/DevicesFilters";

import { useFindDevices } from "@web/features/devices/hooks/useFindDevices";

import { useRoutes } from "@web/shared/contexts/RoutesContext";

export default function ListDevicesPage() {
  const { routes } = useRoutes();

  return (
    <Listing<DeviceListItem, DevicesFiltersInput, DevicesFiltersOutput>
      schema={DevicesFiltersSchema}
      defaultValues={DevicesFiltersDefaultValues}
      columns={DevicesColumns}
      useListing={useFindDevices}
      renderFilters={(form) => <DevicesFilters control={form.control} />}
      createAction={{
        label: "Criar Dispositivo",
        route: routes.CREATE_DEVICE.path,
      }}
    />
  );
}
