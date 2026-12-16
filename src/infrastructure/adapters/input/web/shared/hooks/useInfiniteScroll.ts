import { useEffect } from "react";
import { useIntersectionObserver } from "usehooks-ts";

type UseInfiniteScrollProps = {
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
};

export function useInfiniteScroll({
  hasNextPage = false,
  isFetchingNextPage = false,
  onLoadMore,
}: UseInfiniteScrollProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
  });

  useEffect(() => {
    if (isIntersecting && hasNextPage && !isFetchingNextPage) {
      onLoadMore?.();
    }
  }, [isIntersecting, hasNextPage, isFetchingNextPage, onLoadMore]);

  return {
    sentinelRef: ref,
  };
}
