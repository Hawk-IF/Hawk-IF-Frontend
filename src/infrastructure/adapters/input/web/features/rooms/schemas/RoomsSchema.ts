import { z } from "zod";

export const RoomsFiltersSchema = z.object({
  search: z.string(),
  sections_id: z.string().array(),
  floors_id: z.string().array(),
  status: z.string().array(),
});

export type RoomsFiltersInput = z.input<typeof RoomsFiltersSchema>;
export type RoomsFiltersOutput = z.output<typeof RoomsFiltersSchema>;
