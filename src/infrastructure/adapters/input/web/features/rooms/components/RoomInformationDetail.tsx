import {
  Info,
  UserRound,
  DoorClosed,
  Building2,
  University,
  Users,
  ClipboardList,
} from "lucide-react";

type RoomInformationDetailProps = {
  name: string;
  type: string;
  block: string;
  campus: string;
  capacity: number;
  description: string;
};

export default function RoomInformationDetail({
  name,
  type,
  block,
  campus,
  capacity,
  description,
}: RoomInformationDetailProps) {
  const information = [
    { label: "Nome", value: name, icon: UserRound },
    { label: "Tipo", value: type, icon: DoorClosed },
    { label: "Bloco", value: block, icon: Building2 },
    { label: "Campus", value: campus, icon: University },
    { label: "Capacidade", value: `${capacity} pessoas`, icon: Users },
    { label: "Descrição", value: description, icon: ClipboardList },
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-10 shadow-sm">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-semibold text-slate-900">
        <Info size={26} />
        Informações da Sala
      </h2>

      <div className="space-y-5 px-2">
        {information.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="grid grid-cols-[24px_80px_1fr] items-center gap-2 text-sm"
          >
            <Icon size={18} className="text-slate-600" />

            <span className="text-slate-600">{label}</span>

            <span className="font-medium text-slate-900">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
