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

// Value Objects
import UUID from "@domain/valueObjects/UUID";

export interface IRoomRepository {
  findAll(
    params?: PaginationParams,
  ): Promise<PaginatedResult<{ room: Room; floor: Floor; section: Section }>>;
  findById(
    id: UUID,
  ): Promise<{ room: Room; floor: Floor; section: Section } | null>;
  save(room: Room): Promise<{ room: Room; floor: Floor; section: Section }>;
  update(room: Room): Promise<{ room: Room; floor: Floor; section: Section }>;
  delete(id: UUID): Promise<void>;
}

export interface ISseRoomRepository {
  quantityByStatus(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect;
}
