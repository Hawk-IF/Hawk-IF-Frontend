import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";
import Group from "@/src/domain/entities/access/GroupEntity";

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
    if (value === null || value === undefined) {
      return null;
    }

    const rawValue = value instanceof Group ? value.name : value;
    const normalizedKey = String(rawValue).trim().toLowerCase();

    return GROUP_TYPE_TO_LABEL_MAP[normalizedKey] ?? null;
  }

  static mapList(values: unknown[]): string[] | null {
    const mapped = values
      .map((group) => this.map(group))
      .filter((label): label is string => label !== null);

    return mapped.length > 0 ? mapped : null;
  }
}
