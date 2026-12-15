import { Activity, CheckCircle2, XCircle, Ban, CircleHelp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import RoomEcg from "@web/shared/components/RoomEcg/RoomEcg";

import { RoomsStatus } from "@/src/domain/entities/enums/RoomsStatus";

type RoomStatusDetailProps = {
  status: RoomsStatus | null;
};

type StatusConfig = {
  label: string;
  description: string;
  color: string;
  background: string;
  border: string;
  Icon: LucideIcon;
  duration: number;
};

const statusConfig: Record<RoomsStatus, StatusConfig> = {
  FREE: {
    label: "Sala livre",
    description: "Disponível para utilização",
    color: "text-emerald-700",
    background: "bg-emerald-50",
    border: "border-emerald-200",
    Icon: CheckCircle2,
    duration: 4,
  },
  USED: {
    label: "Sala ocupada",
    description: "Em utilização no momento",
    color: "text-amber-700",
    background: "bg-amber-50",
    border: "border-amber-200",
    Icon: XCircle,
    duration: 1.2,
  },
  INACCESSIBLE: {
    label: "Sala inacessível",
    description: "Utilização temporariamente indisponível",
    color: "text-red-700",
    background: "bg-red-50",
    border: "border-red-200",
    Icon: Ban,
    duration: 0,
  },
};

const fallbackConfig: StatusConfig = {
  label: "Status indefinido",
  description: "Não foi possível identificar o status da sala",
  color: "text-slate-500",
  background: "bg-slate-50",
  border: "border-slate-200",
  Icon: CircleHelp,
  duration: 0,
};

export default function RoomStatusDetail({ status }: RoomStatusDetailProps) {
  const config = status ? statusConfig[status] : fallbackConfig;
  const { Icon } = config;

  return (
    <section className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
          <Activity size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Monitoramento
          </h2>
          <p className="text-xs text-slate-500">Condição atual da sala</p>
        </div>
      </header>

      <div className="py-7">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Sinal de atividade
          </span>

          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span
              className={`size-1.5 rounded-full ${
                status ? "bg-emerald-500" : "bg-slate-300"
              }`}
            />
            {status ? "Monitorando" : "Sem informação"}
          </span>
        </div>

        <div className={`overflow-hidden rounded-xl ${config.background} px-3`}>
          <RoomEcg status={status} />
        </div>
      </div>

      <div
        className={`flex items-center gap-3 rounded-xl border ${config.border} ${config.background} p-4`}
      >
        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-lg bg-white ${config.color}`}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0">
          <p className={`text-sm font-semibold ${config.color}`}>
            {config.label}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">{config.description}</p>
        </div>
      </div>
    </section>
  );
}
