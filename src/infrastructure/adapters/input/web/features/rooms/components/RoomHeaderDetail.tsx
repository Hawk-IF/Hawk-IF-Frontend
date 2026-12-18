import { DoorOpen } from "lucide-react";

type RoomHeaderDetailProps = {
  roomNumber: string | number;
};

export default function RoomHeaderDetail({
  roomNumber,
}: RoomHeaderDetailProps) {
  return (
    <header className="flex items-center gap-5">
      <div className="flex size-21 shrink-0 items-center justify-center rounded-lg bg-emerald-100/60 text-emerald-950">
        <DoorOpen size={44} strokeWidth={2.5} />
      </div>

      <h1 className="text-3xl font-semibold text-emerald-950">
        Sala {roomNumber}
      </h1>
    </header>
  );
}
