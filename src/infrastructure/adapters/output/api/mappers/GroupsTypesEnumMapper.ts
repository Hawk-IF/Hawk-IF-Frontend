import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";

const API_TO_GROUP_TYPE_MAP: Record<string, GroupsTypes> = {
  // INSTITUTION_COORDINATOR
  institution_coordinator: GroupsTypes.INSTITUTION_COORDINATOR,
  coordenador_instituicao: GroupsTypes.INSTITUTION_COORDINATOR,
  inst_coord: GroupsTypes.INSTITUTION_COORDINATOR,

  // COORDINATOR
  coordinator: GroupsTypes.COORDINATOR,
  coordenador: GroupsTypes.COORDINATOR,
  coord: GroupsTypes.COORDINATOR,

  // COADS
  coads: GroupsTypes.COADS,

  // TEACHER
  teacher: GroupsTypes.TEACHER,
  professor: GroupsTypes.TEACHER,
  prof: GroupsTypes.TEACHER,

  // STUDENT
  student: GroupsTypes.STUDENT,
  aluno: GroupsTypes.STUDENT,
  estudante: GroupsTypes.STUDENT,

  // VISITOR
  visitor: GroupsTypes.VISITOR,
  visitante: GroupsTypes.VISITOR,
  guest: GroupsTypes.VISITOR,
};

export class GroupsTypesEnumMapper {
  static map(value: unknown): GroupsTypes | null {
    if (value === null || value === undefined) {
      return null;
    }

    const normalizedKey = String(value).trim().toLowerCase();

    return API_TO_GROUP_TYPE_MAP[normalizedKey] ?? null;
  }

  static mapList(values: unknown[]): GroupsTypes[] {
    const mapped = values
      .map((val) => this.map(val))
      .filter((groupType): groupType is GroupsTypes => groupType !== null);

    return mapped.length > 0 ? mapped : [GroupsTypes.VISITOR];
  }
}
