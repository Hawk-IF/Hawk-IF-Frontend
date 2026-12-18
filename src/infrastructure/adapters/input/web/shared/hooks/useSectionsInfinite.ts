import { useInfiniteQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

const LIMIT = 20;

type TParams = {
  search?: string;
  campuses_id?: string[];
};

export const useSectionsInfinite = (params?: TParams) => {
  return useInfiniteQuery({
    queryKey: ["sections", "infinite", params],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      useCaseDependencies.getAllSections.execute({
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
