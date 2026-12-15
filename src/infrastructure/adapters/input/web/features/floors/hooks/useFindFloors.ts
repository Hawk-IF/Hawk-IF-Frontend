import { useQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

import type { PaginationParams } from "@/src/application/ports/shared/Pagination";
import type { FloorsFiltersOutput } from "@web/features/floors/schemas/FloorsSchema";

type FindFloorsParams = PaginationParams & FloorsFiltersOutput;

export const useFindFloors = (params: FindFloorsParams) => {
  return useQuery({
    queryKey: ["Floors", "Find", params],
    queryFn: () =>
      useCaseDependencies.getAllFloors.execute(
        {
          limit: params.limit,
          offset: params.offset,
        },
        params.search,
        params.sections_id,
      ),
  });
};
