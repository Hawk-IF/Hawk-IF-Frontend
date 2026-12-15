import { Badge } from "@web/shared/components/ui/badge";
import { RoomsStatus } from "@domain/entities/enums/RoomsStatus";
import { RoomsStatusEnumMapper } from "@web/shared/utils/mappers/RoomsStatusEnumMapper";
import { CircleDot } from "lucide-react";

type RoomStatusBadgeProps = {
  status: RoomsStatus;
};

const variants = {
  [RoomsStatus.FREE.toLowerCase()]:
    "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",

  [RoomsStatus.USED.toLowerCase()]:
    "bg-amber-100 text-amber-700 hover:bg-amber-100",

  [RoomsStatus.INACCESSIBLE.toLowerCase()]:
    "bg-red-100 text-red-700 hover:bg-red-100",
} satisfies Record<string, string>;

const RoomStatusBadge = ({ status }: RoomStatusBadgeProps) => {
  const config = variants[status.toLowerCase()];

  return (
    <Badge className={`flex gap-2 ${config}`}>
      <CircleDot strokeWidth="3" /> {RoomsStatusEnumMapper.map(status)}
    </Badge>
  );
};

export default RoomStatusBadge;
