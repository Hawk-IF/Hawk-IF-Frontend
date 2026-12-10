import type { ReactNode } from "react";
import type { AccessControl } from "../types/access.types";
import { useUser } from "../contexts/UserContext";
import { hasGroupAccess } from "../utils/hasGroupAccess";

type CanProps = AccessControl & {
  children: ReactNode;
  fallback?: ReactNode;
};

export default function Can({
  allowList,
  blockList,
  children,
  fallback = null,
}: CanProps) {
  const { groups } = useUser();

  const isAllowed = hasGroupAccess(
    groups.map((element) => element.name!),
    allowList,
    blockList,
  );

  if (!isAllowed) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
