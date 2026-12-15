import { useQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

import type { PaginationParams } from "@/src/application/ports/shared/Pagination";
import type { RoomsFiltersOutput } from "@web/features/rooms/schemas/RoomsSchema";

type FindRoomsParams = PaginationParams & RoomsFiltersOutput;

export const useFindRooms = (params: FindRoomsParams) => {
  return useQuery({
    queryKey: ["Rooms", "Find", params],
    queryFn: () =>
      useCaseDependencies.getAllRooms.execute(
        {
          limit: params.limit,
          offset: params.offset,
        },
        params.search,
        params.sections_id,
        params.floors_id,
        params.status,
      ),
  });
};
