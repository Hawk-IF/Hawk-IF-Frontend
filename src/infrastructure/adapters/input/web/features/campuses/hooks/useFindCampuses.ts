import { useQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

import type { PaginationParams } from "@/src/application/ports/shared/Pagination";
import type { CampusesFiltersOutput } from "@web/features/campuses/schemas/CampusesSchema";

type FindCampusesParams = PaginationParams & CampusesFiltersOutput;

export const useFindCampuses = (params: FindCampusesParams) => {
  return useQuery({
    queryKey: ["Campuses", "Find", params],
    queryFn: () =>
      useCaseDependencies.getAllCampuses.execute(
        {
          limit: params.limit,
          offset: params.offset,
        },
        params.institution_id,
      ),
  });
};
