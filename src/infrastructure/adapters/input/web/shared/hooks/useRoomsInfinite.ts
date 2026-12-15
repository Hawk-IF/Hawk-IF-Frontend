import { useInfiniteQuery } from "@tanstack/react-query";
import useCaseDependencies from "@/src/core/di/UseCaseDependencies";

const LIMIT = 20;

export const useRoomsInfinite = () => {
  return useInfiniteQuery({
    queryKey: ["rooms", "infinite"],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      useCaseDependencies.getAllRooms.execute({
        offset: pageParam,
        limit: LIMIT,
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
