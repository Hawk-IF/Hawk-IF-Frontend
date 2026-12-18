import type { DefaultValues } from "react-hook-form";
import type { ColumnDef } from "@tanstack/react-table";

import type { DevicesFiltersInput } from "@web/features/devices/schemas/DevicesSchema";

import type Device from "@domain/entities/devices/DeviceEntity";
import type Room from "@/src/domain/entities/locations/RoomEntity";
import type Campus from "@/src/domain/entities/locations/CampusEntity";

import ListingActions from "@web/shared/components/Listing/ListingActions";

import { FileSearchCorner, Pencil } from "lucide-react";

import { createListingActionsColumn } from "@web/shared/utils/listing/CreateListingActionsColumn";
import { listingFeatures } from "@web/shared/constants/listing";
import { DevicesTypesEnumMapper } from "@web/shared/utils/mappers/DevicesTypesEnumMapper";

export type DeviceListItem = {
  device: Device;
  room: Room | null;
  campus: Campus;
};

export const DevicesFiltersDefaultValues: DefaultValues<DevicesFiltersInput> = {
  search: "",
  rooms_id: [],
};

export const DevicesColumns: ColumnDef<
  typeof listingFeatures,
  DeviceListItem
>[] = [
  {
    id: "name",
    accessorFn: (row): unknown => row.device.name,
    header: "Nome",
  },
  {
    id: "type",
    accessorFn: (row): unknown =>
      row.device.type ? DevicesTypesEnumMapper.map(row.device.type) : "-",
    header: "Tipo de dispositivo",
  },
  {
    id: "ip",
    accessorFn: (row): unknown => row.device.ip,
    header: "IP",
  },
  {
    id: "mask",
    accessorFn: (row): unknown => row.device.mask,
    header: "Máscara",
  },
  {
    id: "room",
    accessorFn: (row): unknown => row.room?.number,
    header: "Sala",
  },
  createListingActionsColumn<DeviceListItem>({
    renderActions: (row) => (
      <ListingActions
        actions={[
          {
            label: "Visualizar dispositivo",
            route: row.device.id
              ? `/organization/devices/${row.device.id.value}`
              : null,
            icon: FileSearchCorner,
          },
          {
            label: "Editar dispositivo",
            route: row.device.id
              ? `/organization/devices/${row.device.id.value}/edit`
              : null,
            icon: Pencil,
          },
        ]}
      />
    ),
  }),
];
