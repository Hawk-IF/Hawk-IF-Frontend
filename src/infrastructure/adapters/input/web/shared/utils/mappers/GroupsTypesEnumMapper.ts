import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";
import Group from "@/src/domain/entities/access/GroupEntity";
import { EnumMapper } from "./EnumMapper";

const GROUP_TYPE_TO_LABEL_MAP: Record<string, string> = {
  [GroupsTypes.INSTITUTION_COORDINATOR]: "Coordenador Institucional",
  [GroupsTypes.COORDINATOR]: "Coordenador",
  [GroupsTypes.COADS]: "Coades",
  [GroupsTypes.TEACHER]: "Professor",
  [GroupsTypes.STUDENT]: "Estudante",
  [GroupsTypes.VISITOR]: "Visitante",
};

export class GroupsTypesEnumMapper {
  static map(value: unknown): string | null {
    return EnumMapper.map(
      value,
      GROUP_TYPE_TO_LABEL_MAP,
      value instanceof Group ? value.name : value,
    );
  }

  static mapList(values: unknown[]): string[] | null {
    return EnumMapper.mapList(values, this.map);
  }
}
