import { GroupsTypes } from "@domain/entities/enums/GroupsTypes";
import { EnumMapper } from "./EnumMapper";

const GROUP_TYPE_TO_API_MAP: Record<GroupsTypes, string> = {
  [GroupsTypes.INSTITUTION_COORDINATOR]: "Institution_coordinator",
  [GroupsTypes.COORDINATOR]: "Coordinator",
  [GroupsTypes.COADS]: "Coads",
  [GroupsTypes.TEACHER]: "Teacher",
  [GroupsTypes.STUDENT]: "Student",
  [GroupsTypes.VISITOR]: "Visitor",
};

const API_TO_GROUP_TYPE_MAP = EnumMapper.buildIncomingMap(
  GROUP_TYPE_TO_API_MAP,
);

export class GroupsTypesEnumMapper {
  static map(value: unknown): GroupsTypes | null {
    return EnumMapper.map(value, API_TO_GROUP_TYPE_MAP);
  }

  static mapList(values: unknown[]): GroupsTypes[] {
    return EnumMapper.mapList(values, (value) => this.map(value), [
      GroupsTypes.VISITOR,
    ]);
  }

  static reverse(value: GroupsTypes | null | undefined): string | null {
    return EnumMapper.reverse(value, GROUP_TYPE_TO_API_MAP);
  }

  static reverseList(values: (GroupsTypes | null | undefined)[]): string[] {
    return EnumMapper.reverseList(values, (value) => this.reverse(value));
  }
}
