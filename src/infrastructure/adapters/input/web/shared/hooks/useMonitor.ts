import { useEffect, useState } from "react";
import type {
  SseCallbacks,
  SseDisconnect,
} from "@/src/application/ports/shared/Sse";

type SseMonitorUseCase<TData, TParams extends readonly unknown[] = []> = {
  execute(callbacks: SseCallbacks<TData>, ...params: TParams): SseDisconnect;
};

type UseMonitorOptions<TData> = {
  initialData?: TData | null;
  enabled?: boolean;
};

export const useMonitor = <TData, TParams extends readonly unknown[] = []>(
  useCase: SseMonitorUseCase<TData, TParams>,
  params: TParams,
  options?: UseMonitorOptions<TData>,
) => {
  const { initialData = null, enabled = true } = options ?? {};

  const [data, setData] = useState<TData | null>(initialData);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const callbacks: SseCallbacks<TData> = {
      onMessage: (message) => {
        setError(null);
        setData(message);
      },
      onError: (err) => {
        setError(err);
        setData(null);
      },
    };

    const disconnect = useCase.execute(callbacks, ...params);

    return disconnect;
  }, [useCase, enabled, params]);

  return {
    data,
    error,
    isConnected: enabled && !error,
  };
};
