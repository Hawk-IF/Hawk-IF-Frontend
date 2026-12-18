import { RoomsStatus } from "@domain/entities/enums/RoomsStatus";
import { EnumMapper } from "./EnumMapper";

const ROOM_STATUS_TO_API_MAP: Record<RoomsStatus, string> = {
  [RoomsStatus.FREE]: "Free",
  [RoomsStatus.USED]: "Used",
  [RoomsStatus.INACCESSIBLE]: "Inaccessible",
};

const API_TO_ROOM_STATUS_MAP = EnumMapper.buildIncomingMap(
  ROOM_STATUS_TO_API_MAP,
);

export class RoomsStatusEnumMapper {
  static map(value: unknown): RoomsStatus | null {
    return EnumMapper.map(value, API_TO_ROOM_STATUS_MAP);
  }

  static mapList(values: unknown[]): RoomsStatus[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      RoomsStatus.INACCESSIBLE,
    ]);
  }

  static reverse(value: RoomsStatus | null | undefined): string | null {
    return EnumMapper.reverse(value, ROOM_STATUS_TO_API_MAP);
  }

  static reverseList(values: (RoomsStatus | null | undefined)[]): string[] {
    return EnumMapper.reverseList(values, (value) => this.reverse(value));
  }
}
