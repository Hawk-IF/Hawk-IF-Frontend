import { describe, test, expect, vi, beforeEach } from "vitest";

import { BaseSseRepository } from "@api/repositories/BaseSseRepository";
import type { sseApi } from "@api/clients/sseApi";
import type ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";
import type { SseCallbacks } from "@/src/application/ports/shared/Sse";

type TestDto = {
  quantity: number;
};

class TestSseRepository extends BaseSseRepository {
  connect(callbacks: SseCallbacks<TestDto>) {
    return this.handleConnection("/rooms/quantity", callbacks);
  }
}

describe("BaseSseRepository", () => {
  const mockConnect = vi.fn();
  const mockCreate = vi.fn();

  const sseClient = {
    connect: mockConnect,
  } as unknown as sseApi;

  const exceptionMapper = {
    create: mockCreate,
  } as unknown as ExceptionMapperFactory;

  const repository = new TestSseRepository(sseClient, exceptionMapper);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("deve estabelecer conexão SSE utilizando o método GET", () => {
    const disconnect = vi.fn();
    mockConnect.mockReturnValue(disconnect);

    const callbacks = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    const result = repository.connect(callbacks);

    expect(mockConnect).toHaveBeenCalledOnce();
    expect(mockConnect).toHaveBeenCalledWith(
      "/rooms/quantity",
      { method: "GET" },
      expect.objectContaining({
        onMessage: callbacks.onMessage,
        onError: expect.any(Function),
      }),
    );

    expect(result).toBe(disconnect);
  });

  test("deve encaminhar mensagens recebidas para onMessage", () => {
    const callbacks = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    repository.connect(callbacks);

    const options = mockConnect.mock.calls[0][2];

    const dto: TestDto = { quantity: 10 };

    options.onMessage(dto);

    expect(callbacks.onMessage).toHaveBeenCalledOnce();
    expect(callbacks.onMessage).toHaveBeenCalledWith(dto);
  });

  test("deve mapear erros antes de encaminhá-los para onError", () => {
    const callbacks = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    const originalError = new Error("Erro SSE");
    const mappedError = new Error("Erro mapeado");

    mockCreate.mockReturnValue(mappedError);

    repository.connect(callbacks);

    const options = mockConnect.mock.calls[0][2];

    options.onError(originalError);

    expect(mockCreate).toHaveBeenCalledOnce();
    expect(mockCreate).toHaveBeenCalledWith(originalError);

    expect(callbacks.onError).toHaveBeenCalledOnce();
    expect(callbacks.onError).toHaveBeenCalledWith(mappedError);
  });
});