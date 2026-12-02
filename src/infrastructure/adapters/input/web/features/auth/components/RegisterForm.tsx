// Bibliotecas externas
import { useEffect, useMemo, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Mail, School, User, Landmark } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Link, useLocation } from "react-router";

// shadcn/ui
import { FieldGroup } from "@web/shared/components/ui/field";

// Components
import ErrorAlert from "@web/shared/components/ErrorAlert";
import FormField from "@web/shared/components/FormField";
import FormPaginatedSelect from "../../../shared/components/FormPaginatedSelect";
import SubmitButton from "./SubmitButton";
import Logo from "./Logo";

// Hooks
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";
import { useInstitutionsInfinite } from "@web/shared/hooks/useInstitutionsInfinite";
import { useCampusInfinite } from "@web/shared/hooks/useCampusInfinite";

// Auth
import { useAuth } from "@web/contexts/AuthContext";

// Schemas
import {
  RegisterSchema,
  type RegisterSchemaFormValues,
} from "../schemas/RegisterSchema";

export default function RegisterForm() {
  const { isXl, isMd } = useBreakpoint();
  const location = useLocation();

  const { register } = useAuth();
  const { reset: resetRegister } = register;

  const form = useForm<RegisterSchemaFormValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      campusId: "",
    },
  });

  const selectedInstitutionId = useWatch({
    control: form.control,
    name: "institutionId",
  });

  const prevInstitutionRef = useRef(selectedInstitutionId);

  useEffect(() => {
    if (prevInstitutionRef.current !== selectedInstitutionId) {
      form.setValue("campusId", "", {
        shouldValidate: form.formState.isSubmitted,
      });
      prevInstitutionRef.current = selectedInstitutionId;
    }
  }, [selectedInstitutionId, form]);

  const institutionsQuery = useInstitutionsInfinite();
  const campusesQuery = useCampusInfinite(selectedInstitutionId);

  const institutionOptions = useMemo(() => {
    return (
      institutionsQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((institution) => {
          const name = institution.name;
          if (!name) return [];

          const value = institution.id?.value;
          if (!value) return [];

          return [{ label: name, value }];
        }),
      ) ?? []
    );
  }, [institutionsQuery.data]);

  const campusOptions = useMemo(() => {
    return (
      campusesQuery.data?.pages.flatMap((page) =>
        page.data.flatMap((campus) => {
          const name = campus.name;
          if (!name) return [];

          const value = campus.id?.value;
          if (!value) return [];

          return [{ label: name, value }];
        }),
      ) ?? []
    );
  }, [campusesQuery.data]);

  function onSubmit(values: RegisterSchemaFormValues) {
    const { name, email, password, campusId } = values;

    register.mutate({ name, email, password, campus_id: campusId });
  }

  useEffect(() => {
    form.reset();
    resetRegister();
  }, [location.pathname, form, resetRegister]);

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
          Preencha as informações solicitadas para criar seu acesso.
        </p>
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-5"
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="name"
            label="Nome"
            placeholder="Digite seu nome aqui"
            icon={User}
            autoComplete="name"
          />

          <FormField
            control={form.control}
            name="email"
            label="Email"
            placeholder="Digite seu email aqui"
            icon={Mail}
            autoComplete="email"
          />

          <FormField
            control={form.control}
            name="password"
            label="Senha"
            placeholder="Crie uma senha"
            icon={LockKeyhole}
            type="password"
            autoComplete="new-password"
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            label="Confirmar senha"
            placeholder="Digite sua senha novamente"
            icon={LockKeyhole}
            type="password"
            autoComplete="new-password"
          />

          <FormPaginatedSelect
            control={form.control}
            name="institutionId"
            label="Instituição"
            placeholder={
              institutionsQuery.isLoading
                ? "Carregando instituições..."
                : "Selecione uma instituição"
            }
            icon={Landmark}
            options={institutionOptions}
            disabled={institutionsQuery.isLoading}
            hasNextPage={institutionsQuery.hasNextPage}
            isFetchingNextPage={institutionsQuery.isFetchingNextPage}
            onLoadMore={institutionsQuery.fetchNextPage}
          />

          <FormPaginatedSelect
            control={form.control}
            name="campusId"
            label="Campus"
            placeholder={
              !selectedInstitutionId
                ? "Selecione primeiro uma instituição"
                : campusesQuery.isLoading
                  ? "Carregando campi..."
                  : "Selecione um campus"
            }
            icon={School}
            options={campusOptions}
            disabled={!selectedInstitutionId || campusesQuery.isLoading}
            hasNextPage={campusesQuery.hasNextPage}
            isFetchingNextPage={campusesQuery.isFetchingNextPage}
            onLoadMore={campusesQuery.fetchNextPage}
          />
        </FieldGroup>

        <ErrorAlert
          message={register.error?.message}
          title="Falha no cadastro"
        />

        <SubmitButton
          isPending={register.isPending}
          pendingLabel="Cadastrando..."
        >
          Cadastrar
        </SubmitButton>
      </form>

      <div className="text-center text-sm text-slate-600">
        Já possui uma conta?{" "}
        <Link
          to="/auth/login"
          className="
                        font-semibold text-emerald-800
                        transition-colors
                        hover:text-emerald-600
                        hover:underline
                        underline-offset-4
                    "
        >
          Entrar
        </Link>
      </div>
    </section>
  );
}
