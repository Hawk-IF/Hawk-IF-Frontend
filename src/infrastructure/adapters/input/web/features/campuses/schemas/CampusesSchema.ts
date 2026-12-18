import { z } from "zod";

export const CampusesFiltersSchema = z.object({
  institution_id: z.string(),
});

export type CampusesFiltersInput = z.input<typeof CampusesFiltersSchema>;
export type CampusesFiltersOutput = z.output<typeof CampusesFiltersSchema>;

export const CampusesFormSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  acronym: z.string().min(1, "O acrônimo é obrigatório"),
  institution_id: z.string().min(1, "A instituição é obrigatório"),
});
export type CampusesFormInput = z.input<typeof CampusesFormSchema>;
export type CampusesFormOutput = z.output<typeof CampusesFormSchema>;
