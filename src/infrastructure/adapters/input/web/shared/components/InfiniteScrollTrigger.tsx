import { Loader2 } from "lucide-react";

type InfiniteScrollTriggerProps = {
  sentinelRef: React.Ref<HTMLDivElement>;
  isFetchingNextPage?: boolean;
};

export default function InfiniteScrollTrigger({
  sentinelRef,
  isFetchingNextPage = false,
}: InfiniteScrollTriggerProps) {
  return (
    <div
      ref={sentinelRef}
      className="flex items-center justify-center py-2 text-xs text-slate-500"
    >
      {isFetchingNextPage ? (
        <span className="flex items-center gap-1.5">
          <Loader2 className="size-3.5 animate-spin text-emerald-700" />
          Carregando mais...
        </span>
      ) : (
        <span>Role para carregar mais</span>
      )}
    </div>
  );
}
