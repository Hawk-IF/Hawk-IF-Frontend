import { RoomsTypes } from "@domain/entities/enums/RoomsTypes";
import { EnumMapper } from "./EnumMapper";

const ROOM_TYPE_TO_API_MAP: Record<RoomsTypes, string> = {
  [RoomsTypes.LABORATORY]: "Laboratory",
  [RoomsTypes.CLASSROOM]: "Classroom",
  [RoomsTypes.TEACHER]: "Teacher",
  [RoomsTypes.MANAGEMENT]: "Management",
  [RoomsTypes.OTHERS]: "Others",
};

const API_TO_ROOM_TYPE_MAP = EnumMapper.buildIncomingMap(ROOM_TYPE_TO_API_MAP);

export class RoomsTypesEnumMapper {
  static map(value: unknown): RoomsTypes | null {
    return EnumMapper.map(value, API_TO_ROOM_TYPE_MAP);
  }

  static mapList(values: unknown[]): RoomsTypes[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      RoomsTypes.OTHERS,
    ]);
  }

  static reverse(value: RoomsTypes | null | undefined): string | null {
    return EnumMapper.reverse(value, ROOM_TYPE_TO_API_MAP);
  }

  static reverseList(values: (RoomsTypes | null | undefined)[]): string[] {
    return EnumMapper.reverseList(values, (value) => this.reverse(value));
  }
}
