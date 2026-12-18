import { z } from "zod";

export const SectionsFiltersSchema = z.object({
  search: z.string(),
  campuses_id: z.string().array(),
});

export type SectionsFiltersInput = z.input<typeof SectionsFiltersSchema>;
export type SectionsFiltersOutput = z.output<typeof SectionsFiltersSchema>;

export const SectionsFormSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  campus_id: z.string().min(1, "O campus é obrigatório"),
});
export type SectionsFormInput = z.input<typeof SectionsFormSchema>;
export type SectionsFormOutput = z.output<typeof SectionsFormSchema>;
