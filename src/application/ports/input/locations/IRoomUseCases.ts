// Entities
import type Room from "@domain/entities/locations/RoomEntity";
import type Floor from "@/src/domain/entities/locations/FloorEntity";
import type Section from "@/src/domain/entities/locations/SectionEntity";

// Shared
import type {
  PaginationParams,
  PaginatedResult,
} from "@application/ports/shared/Pagination";

import type {
  SseCallbacks,
  SseDisconnect,
} from "@application/ports/shared/Sse";

export interface IGetAllRoomsUseCase {
  execute(
    params?: PaginationParams & {
      search?: string;
      sections_id?: string[];
      floors_id?: string[];
      status?: string[];
    },
  ): Promise<PaginatedResult<{ room: Room; floor: Floor; section: Section }>>;
}

export interface ICreateRoomUseCase {
  execute(payload: {
    name: string;
    description: string | null;
    floor_id: string;
    number: number;
    status: string;
    type: string;
    capacity: number | null;
  }): Promise<{ room: Room; floor: Floor; section: Section }>;
}

export interface IUpdateRoomUseCase {
  execute(
    original: Room,
    payload: {
      name: string;
      description: string | null;
      floor_id: string;
      number: number;
      status: string;
      type: string;
      capacity: number | null;
    },
  ): Promise<{ room: Room; floor: Floor; section: Section }>;
}

export interface IMonitorRoomByIdUseCase {
  execute(
    callbacks: SseCallbacks<{ room: Room; floor: Floor; section: Section }>,
    id: string,
  ): SseDisconnect;
}

export interface IMonitorRoomQuantityStatusUseCase {
  execute(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect;
}
