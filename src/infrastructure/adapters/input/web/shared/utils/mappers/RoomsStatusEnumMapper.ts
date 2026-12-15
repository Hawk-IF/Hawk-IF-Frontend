import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import Room from "@/src/domain/entities/locations/RoomEntity";
import { EnumMapper } from "./EnumMapper";

const ROOM_TYPE_TO_LABEL_MAP: Record<string, string> = {
  [RoomsStatus.FREE.toLowerCase()]: "Livre",
  [RoomsStatus.USED.toLowerCase()]: "Ocupada",
  [RoomsStatus.INACCESSIBLE.toLowerCase()]: "Inacessível",
};

export class RoomsStatusEnumMapper {
  static map(value: unknown): string | null {
    return EnumMapper.map(
      value,
      ROOM_TYPE_TO_LABEL_MAP,
      value instanceof Room ? value.status : value,
    );
  }

  static mapList(values: unknown[]): string[] | null {
    return EnumMapper.mapList(values, this.map);
  }
}
