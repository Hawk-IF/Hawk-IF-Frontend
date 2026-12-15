import { z } from "zod";

const matriculaRegex = /^\\d+$/;

export const LoginWithSystemSchema = z.object({
  identifier: z
    .string({ message: "Informe um email ou matrícula válido." })
    .trim()
    .refine(
      (value) => {
        const isEmail = z.email().safeParse(value).success;
        const isMatricula = matriculaRegex.test(value);
        return isEmail || isMatricula;
      },
      { message: "Informe um email ou matrícula válido." },
    ),
  password: z.string().min(1, "Informe sua senha."),
});

export type LoginWithSystemSchemaFormValues = z.infer<
  typeof LoginWithSystemSchema
>;

export const LoginWithDevelopmentSchema = z.object({
  email: z.email("Informe um email válido."),
});

export type LoginWithDevelopmentSchemaFormValues = z.infer<
  typeof LoginWithDevelopmentSchema
>;
