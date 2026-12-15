import { RoomsTypes } from "@domain/entities/enums/RoomsTypes";
import { EnumMapper } from "./EnumMapper";

const API_TO_ROOM_TYPE_MAP: Record<string, RoomsTypes> = {
  // LABORATORY
  laboratory: RoomsTypes.LABORATORY,
  lab: RoomsTypes.LABORATORY,
  laboratorio: RoomsTypes.LABORATORY,

  // CLASSROOM
  classroom: RoomsTypes.CLASSROOM,
  room: RoomsTypes.CLASSROOM,
  sala: RoomsTypes.CLASSROOM,
  sala_de_aula: RoomsTypes.CLASSROOM,

  // TEACHER
  teacher: RoomsTypes.TEACHER,
  teachers_room: RoomsTypes.TEACHER,
  professor: RoomsTypes.TEACHER,
  sala_dos_professores: RoomsTypes.TEACHER,

  // MANAGEMENT
  management: RoomsTypes.MANAGEMENT,
  administration: RoomsTypes.MANAGEMENT,
  admin: RoomsTypes.MANAGEMENT,
  diretoria: RoomsTypes.MANAGEMENT,
  gestao: RoomsTypes.MANAGEMENT,
  secretaria: RoomsTypes.MANAGEMENT,

  // OTHERS
  others: RoomsTypes.OTHERS,
  other: RoomsTypes.OTHERS,
  outros: RoomsTypes.OTHERS,
  outra: RoomsTypes.OTHERS,
};

export class RoomsTypesEnumMapper {
  static map(value: unknown): RoomsTypes | null {
    return EnumMapper.map(value, API_TO_ROOM_TYPE_MAP);
  }

  static mapList(values: unknown[]): RoomsTypes[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      RoomsTypes.OTHERS,
    ]);
  }
}
