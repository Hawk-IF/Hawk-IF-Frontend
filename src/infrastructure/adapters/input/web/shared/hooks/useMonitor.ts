import { useEffect, useState } from "react";
import type {
  SseCallbacks,
  SseDisconnect,
} from "@/src/application/ports/shared/Sse";

type SseMonitorUseCase<TData, TParams = void> = {
  execute(
    paramsOrCallbacks: TParams extends void
      ? SseCallbacks<TData>
      : TParams & SseCallbacks<TData>,
  ): SseDisconnect;
};

type UseMonitorOptions<TData> = {
  initialData?: TData | null;
  enabled?: boolean;
};

export const useMonitor = <TData, TParams = void>(
  useCase: SseMonitorUseCase<TData, TParams>,
  params?: TParams,
  options?: UseMonitorOptions<TData>,
) => {
  const { initialData = null, enabled = true } = options ?? {};

  const [data, setData] = useState<TData | null>(initialData);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const payload = {
      ...(params as object),
      onMessage: (message: TData) => {
        setError(null);
        setData(message);
      },
      onError: (err: Error) => {
        setError(err);
        setData(null);
      },
    } as TParams extends void
      ? SseCallbacks<TData>
      : TParams & SseCallbacks<TData>;

    const disconnect = useCase.execute(payload);

    return () => {
      disconnect();
    };
  }, [useCase, enabled, params]);

  const isConnected = enabled && !error;

  return { data, error, isConnected };
};
