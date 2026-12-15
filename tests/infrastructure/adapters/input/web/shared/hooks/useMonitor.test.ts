import { renderHook, act } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";

import { useMonitor } from "@web/shared/hooks/useMonitor";
import type {
  SseCallbacks,
  SseDisconnect,
} from "@/src/application/ports/shared/Sse";

type TestData = {
  quantity: number;
};

type TestParams = [roomId: string, active: boolean];

describe("useMonitor", () => {
  let callbacks: SseCallbacks<TestData> | undefined;
  let disconnect: SseDisconnect;
  let execute: ReturnType<
    typeof vi.fn<
      (callbacks: SseCallbacks<TestData>, ...params: unknown[]) => SseDisconnect
    >
  >;

  const mockData: TestData = { quantity: 10 };

  beforeEach(() => {
    callbacks = undefined;
    disconnect = vi.fn();

    execute = vi.fn((received: SseCallbacks<TestData>) => {
      callbacks = received;
      return disconnect;
    });
  });

  test("deve inicializar com os dados informados", () => {
    const useCase = { execute };

    const { result } = renderHook(() =>
      useMonitor<TestData>(useCase, [], {
        initialData: mockData,
      }),
    );

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
    expect(result.current.isConnected).toBe(true);
    expect(execute).toHaveBeenCalledOnce();
    expect(execute).toHaveBeenCalledWith(expect.any(Object));
  });

  test("deve encaminhar params para useCase.execute", () => {
    const useCase = { execute };
    const params: TestParams = ["room-123", true];

    renderHook(() => useMonitor<TestData, TestParams>(useCase, params));

    expect(execute).toHaveBeenCalledOnce();
    expect(execute).toHaveBeenCalledWith(
      expect.any(Object),
      "room-123",
      true,
    );
  });

  test("deve atualizar os dados ao receber uma mensagem", () => {
    const useCase = { execute };

    const { result } = renderHook(() => useMonitor<TestData>(useCase, []));

    act(() => {
      callbacks?.onMessage(mockData);
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
    expect(result.current.isConnected).toBe(true);
  });

  test("deve armazenar o erro e limpar os dados quando ocorrer uma falha", () => {
    const useCase = { execute };
    const error = new Error("Falha na conexão");

    const { result } = renderHook(() =>
      useMonitor<TestData>(useCase, [], {
        initialData: mockData,
      }),
    );

    act(() => {
      callbacks?.onError(error);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe(error);
    expect(result.current.isConnected).toBe(false);
  });

  test("deve limpar o erro ao receber uma nova mensagem", () => {
    const useCase = { execute };
    const error = new Error("Falha na conexão");

    const { result } = renderHook(() => useMonitor<TestData>(useCase, []));

    act(() => {
      callbacks?.onError(error);
    });

    act(() => {
      callbacks?.onMessage(mockData);
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
    expect(result.current.isConnected).toBe(true);
  });

  test("não deve conectar quando estiver desabilitado", () => {
    const useCase = { execute };

    const { result } = renderHook(() =>
      useMonitor<TestData>(useCase, [], {
        enabled: false,
      }),
    );

    expect(execute).not.toHaveBeenCalled();
    expect(result.current.isConnected).toBe(false);
    expect(result.current.data).toBeNull();
  });

  test("deve desconectar ao desmontar o hook", () => {
    const useCase = { execute };

    const { unmount } = renderHook(() => useMonitor<TestData>(useCase, []));

    expect(execute).toHaveBeenCalledOnce();

    unmount();

    expect(disconnect).toHaveBeenCalledOnce();
  });

  test("deve desconectar e reconectar quando enabled mudar de false para true", () => {
    const useCase = { execute };

    const { rerender } = renderHook(
      ({ enabled }: { enabled: boolean }) =>
        useMonitor<TestData>(useCase, [], { enabled }),
      { initialProps: { enabled: false } },
    );

    expect(execute).not.toHaveBeenCalled();

    rerender({ enabled: true });

    expect(execute).toHaveBeenCalledOnce();

    rerender({ enabled: false });

    expect(disconnect).toHaveBeenCalledOnce();
  });
});