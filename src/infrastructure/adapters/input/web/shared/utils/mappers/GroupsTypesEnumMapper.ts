import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";
import Group from "@/src/domain/entities/access/GroupEntity";
import { EnumMapper } from "./EnumMapper";

const GROUP_TYPE_TO_LABEL_MAP: Record<string, string> = {
  [GroupsTypes.INSTITUTION_COORDINATOR.toLowerCase()]:
    "Coordenador Institucional",
  [GroupsTypes.COORDINATOR.toLowerCase()]: "Coordenador",
  [GroupsTypes.COADS.toLowerCase()]: "Coades",
  [GroupsTypes.TEACHER.toLowerCase()]: "Professor",
  [GroupsTypes.STUDENT.toLowerCase()]: "Estudante",
  [GroupsTypes.VISITOR.toLowerCase()]: "Visitante",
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
