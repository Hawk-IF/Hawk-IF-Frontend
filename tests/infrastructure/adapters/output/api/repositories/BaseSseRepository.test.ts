import { describe, test, expect, vi, beforeEach } from "vitest";

import { BaseSseRepository } from "@api/repositories/BaseSseRepository";
import type { sseApi } from "@api/clients/sseApi";
import type ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";
import type { SseCallbacks } from "@/src/application/ports/shared/Sse";

type TestDto = {
  quantity: number;
};

type TestModel = {
  total: number;
};

class TestSseRepository extends BaseSseRepository {
  connect(
    callbacks: SseCallbacks<TestModel>,
    mapper: (dto: TestDto) => TestModel = (dto) => ({ total: dto.quantity }),
  ) {
    return this.handleConnection("/rooms/quantity", callbacks, mapper);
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

  test("deve estabelecer conexão SSE utilizando o método GET e retornar função de desconexão", () => {
    const disconnect = vi.fn();
    mockConnect.mockReturnValue(disconnect);

    const callbacks: SseCallbacks<TestModel> = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    const result = repository.connect(callbacks);

    expect(mockConnect).toHaveBeenCalledOnce();
    expect(mockConnect).toHaveBeenCalledWith(
      "/rooms/quantity",
      { method: "GET" },
      expect.objectContaining({
        onMessage: expect.any(Function),
        onError: expect.any(Function),
      }),
    );

    expect(result).toBe(disconnect);
  });

  test("deve transformar e encaminhar mensagens recebidas para onMessage usando o mapper", () => {
    const callbacks: SseCallbacks<TestModel> = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    const mapper = vi.fn((dto: TestDto): TestModel => ({
      total: dto.quantity * 2,
    }));

    repository.connect(callbacks, mapper);

    const connectionCallbacks = mockConnect.mock.calls[0][2];
    const dto: TestDto = { quantity: 10 };

    connectionCallbacks.onMessage(dto);

    expect(mapper).toHaveBeenCalledOnce();
    expect(mapper).toHaveBeenCalledWith(dto);

    expect(callbacks.onMessage).toHaveBeenCalledOnce();
    expect(callbacks.onMessage).toHaveBeenCalledWith({ total: 20 });
  });

  test("deve mapear erros antes de encaminhá-los para onError", () => {
    const callbacks: SseCallbacks<TestModel> = {
      onMessage: vi.fn(),
      onError: vi.fn(),
    };

    const originalError = new Error("Erro SSE");
    const mappedError = new Error("Erro mapeado");

    mockCreate.mockReturnValue(mappedError);

    repository.connect(callbacks);

    const connectionCallbacks = mockConnect.mock.calls[0][2];

    connectionCallbacks.onError(originalError);

    expect(mockCreate).toHaveBeenCalledOnce();
    expect(mockCreate).toHaveBeenCalledWith(originalError);

    expect(callbacks.onError).toHaveBeenCalledOnce();
    expect(callbacks.onError).toHaveBeenCalledWith(mappedError);
  });
});