// Bibliotecas externas
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";

// shadcn/ui
import { Button } from "@web/shared/components/ui/button";
import { FieldGroup } from "@web/shared/components/ui/field";

// Components
import ErrorAlert from "@web/shared/components/ErrorAlert";
import FormField from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormField";
import SubmitButton from "./SubmitButton";
import BaseForm from "./BaseForm";

// Auth
import { useAuth } from "@/src/infrastructure/adapters/input/web/shared/contexts/AuthContext";

// Schemas
import {
  LoginWithSystemSchema,
  type LoginWithSystemSchemaFormValues,
} from "../schemas/LoginSchema";

export default function LoginForm() {
  const location = useLocation();

  const { loginWithSystem, loginWithSuap } = useAuth();
  const { reset: resetLoginWithSystem } = loginWithSystem;

  const form = useForm<LoginWithSystemSchemaFormValues>({
    resolver: zodResolver(LoginWithSystemSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  function onSubmit(values: LoginWithSystemSchemaFormValues) {
    loginWithSystem.mutate(values);
  }

  useEffect(() => {
    form.reset();
    resetLoginWithSystem();
  }, [location.pathname, form, resetLoginWithSystem]);

  return (
    <BaseForm paragraph="Insira seus dados de acesso para entrar na sua conta.">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-5"
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="identifier"
            label="Usuário"
            placeholder="Digite seu email ou sua matrícula aqui"
            icon={User}
            autoComplete="email"
          />

          <FormField
            control={form.control}
            name="password"
            label="Senha"
            placeholder="Digite sua senha aqui"
            icon={LockKeyhole}
            type="password"
            autoComplete="current-password"
          />
        </FieldGroup>

        <ErrorAlert
          message={loginWithSystem.error?.message}
          title="Falha na autenticação"
        />

        <div className="space-y-3">
          <SubmitButton
            isPending={loginWithSystem.isPending}
            pendingLabel="Entrando..."
          >
            Entrar
          </SubmitButton>

          <Button
            type="button"
            variant="outline"
            onClick={() => loginWithSuap.mutate()}
            disabled={loginWithSuap.isPending}
            className="
                            h-12 w-full rounded-lg
                            border-slate-200/80
                            bg-white text-base text-emerald-950
                            shadow-sm
                            transition-colors
                            hover:border-emerald-200
                            hover:bg-emerald-50/50
                            disabled:opacity-60
                            cursor-pointer
                        "
          >
            Continuar com SUAP
          </Button>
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
    </BaseForm>
  );
}
