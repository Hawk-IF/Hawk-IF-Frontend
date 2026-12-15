import { memo } from "react";
import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";
import { RoomEcgPulse } from "./RoomEcgPulse";
import { RoomEcgFlatline } from "./RoomEcgFlatline";

type RoomEcgProps = {
  status: RoomsStatus | null;
};

export const roomEcgConfig = {
  [RoomsStatus.FREE]: {
    duration: 2.4,
    color: "#059669",
    pattern: "normal",
  },
  [RoomsStatus.USED]: {
    duration: 1,
    color: "#d97706",
    pattern: "accelerated",
  },
  [RoomsStatus.INACCESSIBLE]: {
    duration: 3,
    color: "#dc2626",
    pattern: "flatline",
  },
} as const;

const paths = {
  normal:
    "M0 32 H12 L17 30 L22 34 L28 32 H38 L43 28 L48 37 L54 8 L61 54 L68 25 L74 32 H92 L97 30 L102 34 L108 32 H120",

  accelerated:
    "M0 32 H5 L9 30 L13 34 L17 32 H22 L26 28 L30 37 L34 8 L40 54 L46 25 L50 32 H55 L59 30 L63 34 L67 32 H72 L76 28 L80 37 L84 8 L90 54 L96 25 L100 32 H120",
};

function RoomEcg({ status }: RoomEcgProps) {
  const config = status ? roomEcgConfig[status] : null;

  return (
    <div className="relative h-28 w-full overflow-hidden">
      <svg
        viewBox="0 0 240 64"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <clipPath id="ecg-clip">
            <rect width="240" height="64" />
          </clipPath>
        </defs>

        <g clipPath="url(#ecg-clip)">
          {config?.pattern === "flatline" ? (
            <RoomEcgFlatline duration={config.duration} color={config.color} />
          ) : config ? (
            <RoomEcgPulse
              duration={config.duration}
              color={config.color}
              path={paths[config.pattern]}
            />
          ) : (
            <path d="M0 32 H240" stroke="#94a3b8" strokeWidth="2" fill="none" />
          )}
        </g>
      </svg>
    </div>
  );
}

export default memo(RoomEcg);
