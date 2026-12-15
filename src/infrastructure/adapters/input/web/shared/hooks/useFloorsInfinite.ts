import { useInfiniteQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

const LIMIT = 20;

export const useFloorsInfinite = (sections_id?: string[]) => {
  return useInfiniteQuery({
    queryKey: ["floors", "infinite", sections_id],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      useCaseDependencies.getAllFloors.execute(
        {
          offset: pageParam,
          limit: LIMIT,
        },
        undefined,
        sections_id,
      ),
    getNextPageParam: (lastPage, allPages) => {
      const items = lastPage.data;
      const loadedCount = allPages.flatMap((page) => page.data).length;

      if (items.length < LIMIT || loadedCount >= lastPage.total) {
        return undefined;
      }

      return loadedCount;
    },
  });
};
