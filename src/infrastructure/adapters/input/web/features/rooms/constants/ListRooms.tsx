// Components
import RoomStatusBadge from "@web/shared/components/RoomStatusBadge";
import ListingActions from "@web/shared/components/Listing/ListingActions";

// Lucide Icons
import { FileSearchCorner, Pencil } from "lucide-react";

// Schemas
import type { RoomsFiltersInput } from "@web/features/rooms/schemas/RoomsSchema";

// React Table & Form
import type { DefaultValues } from "react-hook-form";
import { type ColumnDef } from "@tanstack/react-table";

// Utils
import { createListingActionsColumn } from "@web/shared/utils/listing/CreateListingActionsColumn";

// Constants
import { listingFeatures } from "@web/shared/constants/listing";

// Entities
import type Room from "@domain/entities/locations/RoomEntity";
import type Floor from "@domain/entities/locations/FloorEntity";
import type Section from "@domain/entities/locations/SectionEntity";

// Enuns
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";

export type RoomListItem = {
  room: Room;
  floor: Floor;
  section: Section;
};

export const RoomsFiltersDefaultValues: DefaultValues<RoomsFiltersInput> = {
  search: "",
  sections_id: [],
  floors_id: [],
  status: [],
};

export const RoomsColumns: ColumnDef<typeof listingFeatures, RoomListItem>[] = [
  {
    id: "number",
    accessorFn: (row): unknown => row.room.number,
    header: "Sala",
  },
  {
    id: "section",
    accessorFn: (row): unknown => row.section.name,
    header: "Bloco",
  },
  {
    id: "floor",
    accessorFn: (row): unknown => row.floor.number,
    meta: {
      headerClassName: "text-center",
      cellClassName: "text-center",
    },
    header: "Andar",
  },
  {
    id: "capacity",
    accessorFn: (row): unknown => row.room.capacity,
    meta: {
      headerClassName: "text-center",
      cellClassName: "text-center",
    },
    header: "Capacidade",
  },
  {
    id: "status",
    accessorFn: (row) => row.room.status,
    header: "Status",
    meta: {
      headerClassName: "text-center",
      cellClassName: "text-center",
    },
    cell: ({ getValue }) => {
      const status = getValue<RoomsStatus>();

      return (
        <div className="flex justify-center">
          <RoomStatusBadge status={status} />
        </div>
      );
    },
  },
  createListingActionsColumn<RoomListItem>({
    renderActions: (row) => (
      <ListingActions
        actions={[
          {
            label: "Visualizar sala",
            route: row.room.id
              ? `/organization/rooms/${row.room.id.value}`
              : null,
            icon: FileSearchCorner,
          },
          {
            label: "Editar sala",
            route: row.room.id
              ? `/organization/rooms/${row.room.id.value}/edit`
              : null,
            icon: Pencil,
          },
        ]}
      />
    ),
  }),
];
