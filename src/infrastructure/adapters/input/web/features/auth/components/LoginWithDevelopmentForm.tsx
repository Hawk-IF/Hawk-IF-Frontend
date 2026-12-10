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
import FormField from "@/src/infrastructure/adapters/input/web/shared/components/Form/FormField";
import SubmitButton from "./SubmitButton";
import BaseForm from "./BaseForm";

// Auth
import { useAuth } from "@/src/infrastructure/adapters/input/web/shared/contexts/AuthContext";

// Schemas
import {
  LoginWithDevelopmentSchema,
  type LoginWithDevelopmentSchemaFormValues,
} from "../schemas/LoginSchema";

export default function LoginWithDevelopmentForm() {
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
    <BaseForm paragraph="Insira seus dados de acesso para entrar em uma conta qualquer conta.">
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
    </BaseForm>
  );
}
