import { GroupsTypes } from "@domain/entities/enums/GroupsTypes";
import { EnumMapper } from "./EnumMapper";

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
    return EnumMapper.map(value, API_TO_GROUP_TYPE_MAP);
  }

  static mapList(values: unknown[]): GroupsTypes[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      GroupsTypes.VISITOR,
    ]);
  }
}
