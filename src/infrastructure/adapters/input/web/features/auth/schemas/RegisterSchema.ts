import { z } from "zod";

// Factories
import { PasswordStrongerValidator } from "@/src/infrastructure/adapters/input/web/shared/utils/validators/PasswordStrongerValidator";

const validatePassword = PasswordStrongerValidator.validate(4);

export const RegisterSchema = z
  .object({
    name: z.string().min(1, "Informe o nome do seu usuário."),

    email: z.email("Informe um email válido."),

    password: z
      .string()
      .min(8, "A senha deve possuir pelo menos 8 caracteres.")
      .superRefine((password, ctx) => {
        try {
          validatePassword(password);
        } catch (error) {
          ctx.addIssue({
            code: "custom",
            message: error instanceof Error ? error.message : "Senha fraca.",
          });
        }
      }),

    confirmPassword: z.string().min(1, "Confirme sua senha."),
    institutionId: z.uuid("Informe uma Instituição válida."),
    campusId: z.uuid("Informe um Campus válido."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });

export type RegisterSchemaFormValues = z.infer<typeof RegisterSchema>;

export type RegisterCredentials = Pick<
  RegisterSchemaFormValues,
  "email" | "password"
>;
