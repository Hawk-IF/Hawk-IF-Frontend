import { useInfiniteQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

const LIMIT = 20;

type TParams = {
  institution_id?: string;
};

export const useCampusInfinite = (params?: TParams) => {
  return useInfiniteQuery({
    queryKey: ["campuses", "infinite", params],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      useCaseDependencies.getAllCampuses.execute({
        offset: pageParam,
        limit: LIMIT,
        ...params,
      }),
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
