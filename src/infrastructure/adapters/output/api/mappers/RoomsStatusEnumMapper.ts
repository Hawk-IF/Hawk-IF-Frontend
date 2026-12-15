import { RoomsStatus } from "@domain/entities/enums/RoomsStatus";
import { EnumMapper } from "./EnumMapper";

const API_TO_ROOM_STATUS_MAP: Record<string, RoomsStatus> = {
  // FREE
  free: RoomsStatus.FREE,
  livre: RoomsStatus.FREE,
  available: RoomsStatus.FREE,
  disponivel: RoomsStatus.FREE,

  // USED
  used: RoomsStatus.USED,
  in_use: RoomsStatus.USED,
  occupied: RoomsStatus.USED,
  ocupada: RoomsStatus.USED,
  em_uso: RoomsStatus.USED,

  // INACCESSIBLE
  inaccessible: RoomsStatus.INACCESSIBLE,
  unavailable: RoomsStatus.INACCESSIBLE,
  blocked: RoomsStatus.INACCESSIBLE,
  indisponivel: RoomsStatus.INACCESSIBLE,
  inacessivel: RoomsStatus.INACCESSIBLE,
  interditada: RoomsStatus.INACCESSIBLE,
};

export class RoomsStatusEnumMapper {
  static map(value: unknown): RoomsStatus | null {
    return EnumMapper.map(value, API_TO_ROOM_STATUS_MAP);
  }

  static mapList(values: unknown[]): RoomsStatus[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      RoomsStatus.INACCESSIBLE,
    ]);
  }
}
