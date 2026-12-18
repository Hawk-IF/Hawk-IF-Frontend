import { z } from "zod";

export const RoomsFiltersSchema = z.object({
  search: z.string(),
  sections_id: z.string().array(),
  floors_id: z.string().array(),
  status: z.string().array(),
});

export type RoomsFiltersInput = z.input<typeof RoomsFiltersSchema>;
export type RoomsFiltersOutput = z.output<typeof RoomsFiltersSchema>;

export const RoomsFormSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  description: z.string().nullable(),
  section_id: z.string().min(1, "O bloco é obrigatório"),
  floor_id: z.string().min(1, "O andar é obrigatório"),
  status: z.string().min(1, "O status é obrigatório"),
  type: z.string().min(1, "O tipo é obrigatório"),
  number: z.coerce.number<string>().min(0, "O número não pode ser negativo"),

  capacity: z.coerce
    .number<string>()
    .min(0, "A capacidade não pode ser negativa")
    .nullable(),
});
export type RoomsFormInput = z.input<typeof RoomsFormSchema>;
export type RoomsFormOutput = z.output<typeof RoomsFormSchema>;
