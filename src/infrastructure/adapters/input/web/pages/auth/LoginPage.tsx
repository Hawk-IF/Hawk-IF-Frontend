// Components
import { Button } from "../../shared/components/ui/button";
import BrandOrbitPanel from "@web/features/auth/components/BrandOrbitPanel";
import BrandOrbitBackground from "@web/features/auth/components/BrandOrbitBackground";
import LoginForm from "@/src/infrastructure/adapters/input/web/features/auth/components/LoginForm";
import LoginAnyUserForm from "../../features/auth/components/LoginWithDevelopmentForm";

// Lucide Icons
import { Code2, ArrowLeftRight } from "lucide-react";

// Hooks
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

// Settings
import { Settings } from "@infra/config/Settings";

// React
import { useBoolean } from "usehooks-ts";

const LoginPage = () => {
  const { isXl, isMd } = useBreakpoint();
  const { value: loginWithDevelopment, toggle: changeLogin } =
    useBoolean(false);

  return (
    <>
      {isXl ? <BrandOrbitPanel /> : isMd && <BrandOrbitBackground />}

      {Settings.isDEV && (
        <Button
          onClick={changeLogin}
          variant="outline"
          className="
                        group
                        absolute right-5 top-5 z-50
                        h-10 gap-2.5
                        rounded-xl
                        border-emerald-700
                        bg-white/90
                        px-3.5

                        text-xs font-medium
                        text-emerald-900

                        shadow-sm
                        cursor-pointer

                        transition-all duration-200

                        hover:border-emerald-400
                        hover:bg-emerald-50
                        hover:text-emerald-950
                        hover:shadow-md

                        hover:scale-101
                "
        >
          <Code2 className="size-4 text-emerald-700" />

          <span>
            Modo {loginWithDevelopment ? "Desenvolvimento" : "Normal"}
          </span>

          <ArrowLeftRight className="size-3.5 group-hover:text-emerald-600 text-emerald-800 transition-all" />
        </Button>
      )}
      <div
        className="
          flex flex-1 justify-center
          min-h-0
          xl:h-full xl:max-h-full
          md:h-full md:max-h-9/10
          xl:max-w-full md:max-w-fit
          2xl:px-35 xl:px-20 md:px-0 px-15
          md:py-0 py-10
          xl:my-auto
          rounded-3xl
          scrollbar-none
          overflow-y-auto
      "
      >
        {Settings.isDEV ? (
          loginWithDevelopment ? (
            <LoginAnyUserForm />
          ) : (
            <LoginForm />
          )
        ) : (
          <LoginForm />
        )}
      </div>
    </>
  );
};

export default LoginPage;
