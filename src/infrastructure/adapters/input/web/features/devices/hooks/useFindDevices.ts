import { useQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

import type { PaginationParams } from "@/src/application/ports/shared/Pagination";
import type { DevicesFiltersOutput } from "@web/features/devices/schemas/DevicesSchema";

type FindDevicesParams = PaginationParams & DevicesFiltersOutput;

export const useFindDevices = (params: FindDevicesParams) => {
  return useQuery({
    queryKey: ["Devices", "Find", params],
    queryFn: () =>
      useCaseDependencies.getAllDevices.execute(
        {
          limit: params.limit,
          offset: params.offset,
        },
        params.search,
        params.rooms_id,
      ),
  });
};
