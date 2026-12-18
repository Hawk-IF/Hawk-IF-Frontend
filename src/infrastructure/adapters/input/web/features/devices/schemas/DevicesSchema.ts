import { z } from "zod";

export const DevicesFiltersSchema = z.object({
  search: z.string(),
  rooms_id: z.string().array(),
});

export type DevicesFiltersInput = z.input<typeof DevicesFiltersSchema>;
export type DevicesFiltersOutput = z.output<typeof DevicesFiltersSchema>;

export const DevicesFormSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  ip: z.string().min(1, "O IP é obrigatório"),
  room_id: z.string().min(1, "A sala é obrigatória").nullable(),
  mask: z.string().min(1, "A máscara é obrigatória"),
  type: z.string().min(1, "O tipo é obrigatório"),
});

export type DevicesFormInput = z.input<typeof DevicesFormSchema>;
export type DevicesFormOutput = z.output<typeof DevicesFormSchema>;
