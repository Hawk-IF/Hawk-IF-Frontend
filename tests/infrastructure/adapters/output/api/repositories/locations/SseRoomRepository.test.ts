import { describe, test, expect, vi, beforeEach } from "vitest";

import SseRoomRepository from "@api/repositories/locations/SseRoomRepository";
import type { sseApi } from "@api/clients/sseApi";
import type ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";
import type { SseCallbacks } from "@/src/application/ports/shared/Sse";

type RoomQuantityDto = {
  Free: number;
  Used: number;
  Inaccessible: number;
};

describe("SseRoomRepository", () => {
  const mockConnect = vi.fn();
  const mockCreate = vi.fn();

  const sseClient: Pick<sseApi, "connect"> = {
    connect: mockConnect,
  };

  const exceptionMapper: Pick<ExceptionMapperFactory, "create"> = {
    create: mockCreate,
  };

  const repository = new SseRoomRepository(
    sseClient as sseApi,
    exceptionMapper as ExceptionMapperFactory,
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("deve conectar ao endpoint de quantidade de salas por status", () => {
    const callbacks: SseCallbacks<RoomQuantityDto> = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    const disconnect = vi.fn();
    mockConnect.mockReturnValue(disconnect);

    const result = repository.quantityByStatus(callbacks);

    expect(mockConnect).toHaveBeenCalledOnce();
    expect(mockConnect).toHaveBeenCalledWith(
      "/rooms/status-quantity/",
      { method: "GET" },
      expect.objectContaining({
        onMessage: callbacks.onMessage,
        onError: expect.any(Function),
      }),
    );

    expect(result).toBe(disconnect);
  });
});