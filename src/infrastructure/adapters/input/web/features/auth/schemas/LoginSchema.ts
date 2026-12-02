import { z } from "zod";

export const LoginWithSystemSchema = z.object({
  email: z.email("Informe um email válido."),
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
