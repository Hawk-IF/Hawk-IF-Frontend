import HawkIFLogo from "@web/assets/images/logos/HawkIF_Logo256x256.png";

export default function LoadingPage() {
  return (
    <main
      role="status"
      aria-label="Carregando aplicação"
      className="
                relative flex min-h-screen
                flex-col items-center justify-center
                overflow-hidden bg-slate-50
                px-6
            "
    >
      <div
        aria-hidden="true"
        className="
                    absolute
                    rounded-full border border-emerald-900/5
                    size-145
                "
      />

      <div
        aria-hidden="true"
        className="
                    absolute
                    rounded-full border border-emerald-900/5
                    size-115
                "
      />

      <div className="relative z-10 flex flex-col items-center">
        <div
          className="
                        mb-10
                        animate-[logo-float_3s_ease-in-out_infinite]
                    "
        >
          <img
            src={HawkIFLogo}
            alt="Hawk IF"
            className="
                            size-28 object-contain
                            drop-shadow-sm rounded-full
                            md:size-36
                        "
          />
        </div>

        <div className="relative mb-5 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="
                            size-9 rounded-full
                            border-[3px] border-emerald-100
                            border-t-emerald-700
                            animate-spin
                        "
          />
        </div>

        <h1
          className="
                    text-base font-semibold
                    tracking-tight text-slate-800
                    md:text-lg
                "
        >
          Preparando tudo para você
        </h1>

        <p
          className="
                    mt-2 text-center
                    text-sm text-slate-500
                "
        >
          Aguarde enquanto carregamos a aplicação.
        </p>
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
