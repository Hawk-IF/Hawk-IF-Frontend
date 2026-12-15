import { describe, test, expect, vi, beforeEach } from "vitest";

import SseRoomRepository from "@api/repositories/locations/SseRoomRepository";
import type { sseApi } from "@api/clients/sseApi";
import type ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";
import type { SseCallbacks } from "@/src/application/ports/shared/Sse";

import Room from "@domain/entities/locations/RoomEntity";
import Floor from "@/src/domain/entities/locations/FloorEntity";
import Section from "@/src/domain/entities/locations/SectionEntity";
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomsTypes } from "@/src/domain/entities/enums/RoomsTypes";
import UUID from "@/src/domain/valueObjects/UUID";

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

  const mockRoomResponse = {
    id: "123e4567-e89b-12d3-a456-426614174000",
    name: "Laboratório 01",
    description: "Sala de informática",
    floor: {
      id: "223e4567-e89b-12d3-a456-426614174000",
      number: 1,
      section: {
        id: "323e4567-e89b-12d3-a456-426614174000",
        name: "Bloco A",
      },
    },
    number: 101,
    status: RoomsStatus.FREE,
    type: RoomsTypes.LABORATORY,
    capacity: 40,
  };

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
        onMessage: expect.any(Function),
        onError: expect.any(Function),
      }),
    );

    expect(result).toBe(disconnect);
  });

  test("deve transformar os dados recebidos em quantityByStatus conforme o mapeamento atual", () => {
    const onMessage = vi.fn();
    const callbacks: SseCallbacks<RoomQuantityDto> = {
      onMessage,
      onError: vi.fn(),
    };

    mockConnect.mockImplementation((_url, _options, connectionCallbacks) => {
      connectionCallbacks.onMessage({
        Free: 5,
        Used: 2,
        Inaccessible: 9,
      });
      return vi.fn();
    });

    repository.quantityByStatus(callbacks);

    expect(onMessage).toHaveBeenCalledOnce();
    expect(onMessage).toHaveBeenCalledWith({
      Free: 5,
      Used: 9,
      Inaccessible: 2,
    });
  });

  test("deve conectar ao endpoint de busca de sala por id e reconstruir entidades", () => {
    const id = new UUID("123e4567-e89b-12d3-a456-426614174000");
    const onMessage = vi.fn();
    const callbacks: SseCallbacks<{
      room: Room;
      floor: Floor;
      section: Section;
    } | null> = {
      onMessage,
      onError: vi.fn(),
    };

    const disconnect = vi.fn();
    mockConnect.mockImplementation((_url, _options, connectionCallbacks) => {
      connectionCallbacks.onMessage(mockRoomResponse);
      return disconnect;
    });

    const result = repository.findById(callbacks, id);

    expect(mockConnect).toHaveBeenCalledOnce();
    expect(mockConnect).toHaveBeenCalledWith(
      `/rooms/${id.value}`,
      { method: "GET" },
      expect.objectContaining({
        onMessage: expect.any(Function),
        onError: expect.any(Function),
      }),
    );

    expect(result).toBe(disconnect);
    expect(onMessage).toHaveBeenCalledOnce();

    const payload = onMessage.mock.calls[0][0];
    expect(payload?.room).toBeInstanceOf(Room);
    expect(payload?.floor).toBeInstanceOf(Floor);
    expect(payload?.section).toBeInstanceOf(Section);
    expect(payload?.room.id).toEqual(new UUID(mockRoomResponse.id));
    expect(payload?.room.name).toBe(mockRoomResponse.name);
    expect(payload?.floor.id).toEqual(new UUID(mockRoomResponse.floor.id));
    expect(payload?.section.id).toEqual(
      new UUID(mockRoomResponse.floor.section.id),
    );
  });
});