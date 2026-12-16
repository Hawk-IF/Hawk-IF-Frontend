import { Listing } from "@web/shared/components//Listing/Listing";

import { RoomsFiltersSchema } from "@web/features/rooms/schemas/RoomsSchema";
import { RoomsFiltersDefaultValues } from "@web/features/rooms/constants/ListRooms";
import { RoomsColumns } from "@web/features/rooms/constants/ListRooms";
import { RoomsFilters } from "@/src/infrastructure/adapters/input/web/features/rooms/components/RoomsFilters";

import type { RoomListItem } from "@web/features/rooms/constants/ListRooms";
import type {
  RoomsFiltersInput,
  RoomsFiltersOutput,
} from "@web/features/rooms/schemas/RoomsSchema";

import { useFindRooms } from "@web/features/rooms/hooks/useFindRooms";

import { useRoutes } from "@web/shared/contexts/RoutesContext";

export default function ListRoomsPage() {
  const { routes } = useRoutes();

  return (
    <Listing<RoomListItem, RoomsFiltersInput, RoomsFiltersOutput>
      schema={RoomsFiltersSchema}
      defaultValues={RoomsFiltersDefaultValues}
      columns={RoomsColumns}
      useListing={useFindRooms}
      renderFilters={(form) => (
        <RoomsFilters
          control={form.control}
          setValue={form.setValue}
          isSubmitted={form.formState.isSubmitted}
        />
      )}
      createAction={{
        label: "Criar Sala",
        route: routes.CREATE_ROOM.path,
      }}
    />
  );
}
