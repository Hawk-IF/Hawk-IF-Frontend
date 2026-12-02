// Bibliotecas externas
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";

// shadcn/ui
import { FieldGroup } from "@web/shared/components/ui/field";

// Components
import ErrorAlert from "@web/shared/components/ErrorAlert";
import FormField from "@web/shared/components/FormField";
import SubmitButton from "./SubmitButton";
import Logo from "./Logo";

// Hooks
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

// Auth
import { useAuth } from "@web/contexts/AuthContext";

// Schemas
import {
  LoginWithDevelopmentSchema,
  type LoginWithDevelopmentSchemaFormValues,
} from "../schemas/LoginSchema";

export default function LoginWithDevelopmentForm() {
  const { isXl, isMd } = useBreakpoint();
  const location = useLocation();

  const { loginWithDevelopment } = useAuth();
  const { reset: resetLoginWithDevelopment } = loginWithDevelopment;

  const form = useForm<LoginWithDevelopmentSchemaFormValues>({
    resolver: zodResolver(LoginWithDevelopmentSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: LoginWithDevelopmentSchemaFormValues) {
    loginWithDevelopment.mutate(values);
  }

  useEffect(() => {
    form.reset();
    resetLoginWithDevelopment();
  }, [location.pathname, form, resetLoginWithDevelopment]);

  return (
    <section
      className="
            relative
            flex flex-col items-center
            w-full md:max-w-2xl 
            space-y-12
            p-15
            bg-white xl:bg-transparent
            xl:rounded-none md:rounded-3xl
            xl:shadow-none md:shadow-md
        "
    >
      {!isXl && (
        <Logo
          className={`${isMd && "absolute -top-[calc(clamp(6rem,8vw,8rem)/2)]"} size-[clamp(6rem,8vw,8rem)]! rounded-2xl overflow-hidden`}
        />
      )}

      <div className="w-full text-center xl:text-left">
        <h1 className="sm:text-5xl text-3xl font-extrabold leading-[1.1] tracking-tight text-neutral-950">
          Seja bem-vindo ao <span className="text-emerald-800">Hawk IF!</span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-neutral-500">
          Insira seus dados de acesso para entrar em uma conta qualquer conta.
        </p>
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-5"
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="email"
            label="Email"
            placeholder="Digite seu email aqui"
            icon={Mail}
            autoComplete="email"
          />
        </FieldGroup>

        <ErrorAlert
          message={loginWithDevelopment.error?.message}
          title="Falha na autenticação"
        />

        <div className="space-y-3">
          <SubmitButton
            isPending={loginWithDevelopment.isPending}
            pendingLabel="Entrando..."
          >
            Entrar
          </SubmitButton>
        </div>
      </form>

      <div className="text-center text-sm text-slate-600">
        Ainda não possui uma conta?{" "}
        <Link
          to="/auth/register"
          className="
                        font-semibold text-emerald-800
                        transition-colors
                        hover:text-emerald-600
                        hover:underline
                        underline-offset-4
                    "
        >
          Cadastre-se
        </Link>
      </div>
    </section>
  );
}
