import { DoorOpen } from "lucide-react";

type RoomHeaderDetailProps = {
  roomNumber: string | number;
  blockName: string;
  campusName: string;
};

export default function RoomHeaderDetail({
  roomNumber,
  blockName,
  campusName,
}: RoomHeaderDetailProps) {
  return (
    <header className="flex items-center gap-5">
      <div className="flex size-21 shrink-0 items-center justify-center rounded-lg bg-emerald-100/60 text-emerald-950">
        <DoorOpen size={44} strokeWidth={2.5} />
      </div>

      <div className="min-w-0">
        <h1 className="text-3xl font-semibold text-emerald-950">
          Sala {roomNumber}
        </h1>

        <p className="text-sm font-medium text-slate-600">
          Bloco {blockName} - Campus de {campusName} do IFRN
        </p>
      </div>
    </header>
  );
}
