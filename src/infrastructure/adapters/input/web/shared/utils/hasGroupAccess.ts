import { GroupsTypes } from "@/src/domain/entities/enums/GroupsTypes";
import type { GroupRule } from "../types/access.types";

export function hasGroupAccess(
  groups: GroupsTypes[] = [],
  allowList?: GroupRule,
  blockList?: GroupRule,
): boolean {
  const matchesRule = (rule: GroupRule): boolean => {
    if (!rule) return false;
    if (rule === "*") return true;
    if (rule.length === 0) return false;
    return groups.some((group) => rule.includes(group));
  };

  if (allowList !== undefined && allowList !== null) {
    return matchesRule(allowList);
  }

  if (blockList !== undefined && blockList !== null) {
    return !matchesRule(blockList);
  }

  return true;
}
