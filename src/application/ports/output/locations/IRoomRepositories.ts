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

// Enums
import type { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";

export interface IRoomRepository {
  findAll(
    params?: PaginationParams & {
      name?: string;
      status?: RoomsStatus[];
      floors?: Floor[];
      sections?: Section[];
    },
  ): Promise<PaginatedResult<{ room: Room; floor: Floor; section: Section }>>;

  save(room: Room): Promise<{ room: Room; floor: Floor; section: Section }>;
  update(
    original: Room,
    room: Room,
  ): Promise<{ room: Room; floor: Floor; section: Section }>;
  delete(id: UUID): Promise<void>;
}

export interface ISseRoomRepository {
  findById(
    callbacks: SseCallbacks<{
      room: Room;
      floor: Floor;
      section: Section;
    } | null>,
    id: UUID,
  ): SseDisconnect;

  quantityByStatus(
    callbacks: SseCallbacks<{
      Free: number;
      Used: number;
      Inaccessible: number;
    }>,
  ): SseDisconnect;
}
