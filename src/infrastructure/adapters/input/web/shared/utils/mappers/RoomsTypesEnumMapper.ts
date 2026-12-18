import { RoomsTypes } from "@domain/entities/enums/RoomsTypes";
import { EnumMapper } from "./EnumMapper";

const ROOMS_TYPES_MAP: Record<string, string> = {
  [RoomsTypes.LABORATORY]: "Laboratório",
  [RoomsTypes.CLASSROOM]: "Sala de Aula",
  [RoomsTypes.TEACHER]: "Sala dos Professores",
  [RoomsTypes.MANAGEMENT]: "Administração",
  [RoomsTypes.OTHERS]: "Outros",
};

export class RoomsTypesEnumMapper {
  static map(value: unknown, rowValue: unknown = value): string | null {
    return EnumMapper.map(value, ROOMS_TYPES_MAP, rowValue);
  }

  static mapList(values: unknown[]): string[] | null {
    return EnumMapper.mapList(values, (item) => this.map(item));
  }
}
