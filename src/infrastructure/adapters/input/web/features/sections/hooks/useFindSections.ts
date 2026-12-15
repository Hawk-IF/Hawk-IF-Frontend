import { useQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

import type { PaginationParams } from "@/src/application/ports/shared/Pagination";
import type { SectionsFiltersOutput } from "@web/features/sections/schemas/SectionsSchema";

type FindSectionsParams = PaginationParams & SectionsFiltersOutput;

export const useFindSections = (params: FindSectionsParams) => {
  return useQuery({
    queryKey: ["Sections", "Find", params],
    queryFn: () =>
      useCaseDependencies.getAllSections.execute(
        {
          limit: params.limit,
          offset: params.offset,
        },
        params.search,
        params.campuses_id,
      ),
  });
};
