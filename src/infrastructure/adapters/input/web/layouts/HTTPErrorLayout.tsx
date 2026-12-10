import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@web/shared/components/ui/button";

interface HTTPErrorLayoutProps {
  statusCode: number;
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
}

export default function HTTPErrorLayout({
  statusCode,
  icon: Icon,
  title,
  description,
  buttonText,
  onButtonClick,
}: HTTPErrorLayoutProps) {
  return (
    <main
      className="
            relative flex min-h-screen
            flex-col items-center justify-center
            overflow-hidden bg-slate-50
            px-6
        "
    >
      <div className="relative z-10 w-full max-w-lg space-y-10 text-center">
        <div className="relative mx-auto flex size-32 items-center justify-center">
          <div
            className="
                        absolute inset-0 rounded-full
                        border border-emerald-700/30
                        animate-[pulse_3s_ease-in-out_infinite]
                    "
          />

          <div
            className="
                        absolute inset-2 rounded-full
                        border border-emerald-700/20
                        animate-[spin_12s_linear_infinite]
                    "
          >
            <span
              className="
                            absolute -top-1 left-1/2
                            size-2 -translate-x-1/2
                            rounded-full bg-emerald-800
                            shadow-[0_0_10px_rgba(16,185,129,0.7)]
                        "
            />
          </div>

          <div
            className="
                        flex size-24 items-center justify-center
                        rounded-full border border-emerald-700/40
                        bg-emerald-800/10
                        animate-[pulse_3s_ease-in-out_infinite_0.5s]
                    "
          >
            <Icon
              className="
                                size-12 text-emerald-800
                                animate-[shield-appear_0.8s_ease-out_both]
                            "
              strokeWidth={1.5}
            />
          </div>

          <span
            className="
                        absolute -right-1 top-4 size-3
                        rounded-full bg-emerald-800
                        shadow-[0_0_12px_rgba(16,185,129,0.5)]
                        animate-[pulse_2s_ease-in-out_infinite]
                    "
          />

          <span
            className="
                        absolute -bottom-1 left-5 size-2
                        rounded-full bg-emerald-700/60
                        animate-[pulse_2.5s_ease-in-out_infinite_0.5s]
                    "
          />
        </div>

        <div className="space-y-6">
          <p
            className="
                        text-sm font-semibold uppercase
                        tracking-[0.2em] text-emerald-700
                    "
          >
            Erro {statusCode}
          </p>

          <h1
            className="
                        text-3xl font-bold tracking-tight
                        sm:text-4xl
                    "
          >
            {title}
          </h1>

          <p
            className="
                        mx-auto max-w-md
                        text-sm leading-relaxed
                        text-muted-foreground
                    "
          >
            {description}
          </p>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={onButtonClick}
            className="
                            gap-2 p-6
                            bg-emerald-700 text-white
                            hover:bg-emerald-800
                            cursor-pointer
                            hover:scale-103 transition-all
                    "
          >
            <ArrowLeft className="size-4" />
            {buttonText}
          </Button>
        </div>
      </div>

      <footer
        className="
                absolute bottom-7
                flex flex-col items-center gap-1
            "
      >
        <span
          className="
                    text-xs font-medium
                    tracking-widest text-emerald-900/60
                "
        >
          HAWK IF
        </span>
      </footer>
    </main>
  );
}
