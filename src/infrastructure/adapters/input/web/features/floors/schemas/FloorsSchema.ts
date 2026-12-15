import { z } from "zod";

export const FloorsFiltersSchema = z.object({
  search: z.string(),
  sections_id: z.string().array(),
});

export type FloorsFiltersInput = z.input<typeof FloorsFiltersSchema>;
export type FloorsFiltersOutput = z.output<typeof FloorsFiltersSchema>;
