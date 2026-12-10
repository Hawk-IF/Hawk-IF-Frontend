import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";

export type GroupRule = GroupsTypes[] | "*" | null;

export type AccessControl = {
  allowList?: GroupRule;
  blockList?: GroupRule;
};
