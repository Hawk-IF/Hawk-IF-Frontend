import { z } from "zod";

export const FloorsFiltersSchema = z.object({
  search: z.string(),
  sections_id: z.string().array(),
});

export type FloorsFiltersInput = z.input<typeof FloorsFiltersSchema>;
export type FloorsFiltersOutput = z.output<typeof FloorsFiltersSchema>;

export const FloorsFormSchema = z.object({
  number: z.coerce.number<string>().min(0, "O número não pode ser negativo"),
  section_id: z.string().min(1, "O bloco é obrigatório"),
});
export type FloorsFormInput = z.input<typeof FloorsFormSchema>;
export type FloorsFormOutput = z.output<typeof FloorsFormSchema>;
