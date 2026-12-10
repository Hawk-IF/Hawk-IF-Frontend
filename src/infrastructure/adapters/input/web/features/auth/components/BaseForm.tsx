import type { ReactNode } from "react";

// Components
import Logo from "../../../shared/components/Logo";

// Hooks
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

type BaseFormProps = {
  paragraph: string;
  children: ReactNode;
};

export default function BaseForm({ paragraph, children }: BaseFormProps) {
  const { isMd, isXl } = useBreakpoint();

  return (
    <section
      className="
                relative
                flex flex-col items-center gap-12
                w-full md:max-w-2xl
                xl:py-15 xl:px-5 md:py-10 md:px-15
                xl:bg-transparent bg-white
                xl:rounded-none md:rounded-3xl
                xl:shadow-none md:shadow-md
                my-auto
                shrink-0
        "
    >
      {!isMd && (
        <Logo
          className={`size-[clamp(6rem,8vw,8rem)]! rounded-2xl overflow-clip`}
        />
      )}

      <div className="w-full text-center">
        <h1 className="sm:text-5xl text-3xl font-extrabold leading-[1.1] tracking-tight text-neutral-950">
          Seja bem-vindo ao <br />
          <span className="text-emerald-800">Hawk IF!</span>{" "}
          {isMd && !isXl && (
            <Logo
              className={`inline-block size-15! rounded-xl overflow-clip`}
            />
          )}
        </h1>

        {paragraph && (
          <p className="mt-4 text-base leading-relaxed text-neutral-500">
            {paragraph}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}
